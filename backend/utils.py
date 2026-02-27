import base64
import json

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}


def is_allowed_file(filename: str):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def parse_json_response(content: str):
    # remove spaces at the beginning and end of string
    content = content.strip()

    # remove markdown blocks if present
    if content.startswith('```'):
        content = content.split('\n', 1)[1] if '\n' in content else content[3:]
        if '```' in content:
            content = content.rsplit('```', 1)[0]
        content = content.strip()

    try:
        return json.loads(content)
    except json.JSONDecodeError:
        return None


def generate_feedback(client, image_bytes: bytes, mime_type: str, theme_name: str, theme_description: str, clip_score: float):
    base64_image = base64.b64encode(image_bytes).decode('utf-8')

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": f"""You are a strict fashion theme judge evaluating outfit submissions.

The user submitted this outfit for the "{theme_name}" challenge.
Challenge description: "{theme_description}"

STEP 1 — Check visibility:
If any of these are true, respond with ONLY: {{"outfit_detected": false}}
- No person is visible
- Only face/head visible
- Only upper body without legs visible
- Body is too cropped to assess a complete outfit

STEP 2 — If a full outfit IS visible, score it strictly against the "{theme_name}" theme.
Respond with ONLY this JSON (no markdown, no extra text):
{{"outfit_detected": true, "theme_score": <integer 0-100>, "feedback": "<1-2 sentences>"}}

Scoring rules for theme_score:
- 85-100: Outfit clearly and unmistakably matches "{theme_name}" with strong, multiple theme indicators
- 65-84: Outfit mostly fits "{theme_name}" with key elements present
- 40-64: Outfit partially matches "{theme_name}" but is missing major elements
- 0-39: Outfit does NOT match "{theme_name}" — it belongs to a clearly different style

Be STRICT. A stylish outfit that simply doesn't fit the theme must score low (under 50).
Feedback must mention what specifically matches or doesn't match the theme, plus one actionable tip."""
                        },
                        {
                            "type": "image_url",
                            "image_url": {"url": f"data:{mime_type};base64,{base64_image}"}
                        }
                    ]
                }
            ],
            max_tokens=200
        )

        raw = response.choices[0].message.content
        print(f"LLM response: {raw}")
        result = parse_json_response(raw)

        if result and result.get('outfit_detected'):
            theme_score = result.get('theme_score')
            if isinstance(theme_score, (int, float)) and 0 <= theme_score <= 100:
                # LLM carries 70% weight (it can see and understand the image), CLIP 30%
                blended_score = 0.7 * theme_score + 0.3 * clip_score
            else:
                blended_score = clip_score
            return {
                'outfit_detected': True,
                'feedback': result.get('feedback', ''),
                'blended_score': blended_score,
            }

        return {'outfit_detected': False}

    except Exception as e:
        print(f"Feedback generation error: {str(e)}")
        return {'outfit_detected': False}
