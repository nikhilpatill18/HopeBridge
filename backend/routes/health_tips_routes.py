from flask import Blueprint, jsonify
import json
import os

health_tips = Blueprint('health_tips', __name__)

@health_tips.route('/health-tips', methods=['GET'])
def get_health_tips():
    try:
        # Get the directory where this file is located
        current_dir = os.path.dirname(os.path.abspath(__file__))
        # Go up one level to the backend directory
        backend_dir = os.path.dirname(current_dir)
        # Construct the path to the JSON file
        json_file_path = os.path.join(backend_dir, 'eatright_tips.json')
        
        with open(json_file_path, 'r', encoding='utf-8') as f:
            tips = json.load(f)
        return jsonify(tips)
    except Exception as e:
        return jsonify({'error': str(e)}), 500
