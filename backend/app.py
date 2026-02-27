from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import io
import json
import os
from dotenv import load_dotenv
from openai import OpenAI
from theme_evaluator import ThemeEvaluator
from utils import is_allowed_file, generate_feedback

load_dotenv()

app = Flask(__name__)
CORS(app)

client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

evaluator = ThemeEvaluator()


@app.route('/api/evaluate', methods=['POST'])
def evaluate_outfit():
    try:
        image_file = request.files.get('image')
        theme_name = request.form.get('themeName')
        theme_description = request.form.get('themeDescription', '')
        theme_prompts_raw = request.form.get('themePrompts')

        if not image_file or not theme_name or not theme_prompts_raw:
            return jsonify({'error': True, 'message': 'Missing required fields'}), 400

        if not is_allowed_file(image_file.filename or ''):
            return jsonify({'error': True, 'message': 'Please upload a PNG or JPG image'}), 400

        try:
            theme_prompts = json.loads(theme_prompts_raw)
        except json.JSONDecodeError:
            return jsonify({'error': True, 'message': 'Invalid theme data'}), 400

        image_bytes = image_file.read()
        image = Image.open(io.BytesIO(image_bytes))

        clip_score = evaluator.evaluate(image, theme_prompts)
        mime_type = image_file.content_type or 'image/jpeg'
        result = generate_feedback(client, image_bytes, mime_type, theme_name, theme_description, clip_score)

        if not result['outfit_detected']:
            return jsonify({'error': True, 'message': 'Please upload a photo showing your full outfit (head to toe). Partial or cropped images cannot be rated.'})

        final_score = round(result['blended_score'], 1)
        return jsonify({'error': False, 'score': final_score, 'feedback': result['feedback']})
    
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({'error': True, 'message': 'An error occurred while processing your image'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=3000)
