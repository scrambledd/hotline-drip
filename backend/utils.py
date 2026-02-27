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


def generate_feedback(client, image_bytes: bytes, mime_type: str, theme_name: str, score: float):
    base64_image = base64.b64encode(image_bytes).decode('utf-8')

    if score >= 90:
        score_context = "The outfit is an excellent match for the theme."
    elif score >= 75:
        score_context = "The outfit fits the theme quite well."
    elif score >= 60:
        score_context = "The outfit has some elements that match the theme."
    else:
        score_context = "The outfit could be adjusted to better match the theme"

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": f"""You're a friendly fashion advisor. The user attempted the "{theme_name}" challenge.

First check if this image shows a person's FULL outfit from head to toe (or at least head to below the knees). The full body must be visible to evaluate the outfit properly. If any of these are true, respond with ONLY this JSON:
- No person is visible (e.g. it's a car, landscape, object, etc.)
- Only the face or head is visible
- Only the upper body is visible (torso, chest, shoulders — without seeing the legs/lower half)
- The body is cropped and a complete outfit cannot be assessed
{{"outfit_detected": false}}

If a full outfit IS visible (at minimum showing the upper body down to the legs/feet), respond with ONLY this JSON:
{{"outfit_detected": true, "feedback": "your feedback here"}}

{score_context}

Provide brief, encouraging feedback (1-2 sentences max):
1. What works well about their outfit for this theme
2. One specific styling tip to enhance the look
Be positive, specific, and constructive. Keep it conversational and fun!"""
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
            return {'outfit_detected': True, 'feedback': result.get('feedback', '')}

        return {'outfit_detected': False}

    except Exception as e:
        print(f"Feedback generation error: {str(e)}")
        return {'outfit_detected': False}
