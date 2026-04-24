from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
import re

app = Flask(__name__)
CORS(app)

# Load data
DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'tools.json')

def load_tools():
    with open(DATA_PATH, 'r') as f:
        return json.load(f)

@app.route('/api/tools', methods=['GET'])
def get_tools():
    tools = load_tools()
    return jsonify(tools)

@app.route('/api/recommend', methods=['GET'])
def recommend():
    query = request.args.get('q', '').lower()
    if not query:
        return jsonify([])

    tools = load_tools()

    # Simple NLP: Scoring based on keyword matching in name, description, and tags
    scored_tools = []
    query_words = set(re.findall(r'\w+', query))

    for tool in tools:
        score = 0
        name_words = set(re.findall(r'\w+', tool['name'].lower()))
        desc_words = set(re.findall(r'\w+', tool['description'].lower()))
        tags_words = set([tag.lower() for tag in tool['tags']])

        # Exact matches in name get highest weight
        score += len(query_words.intersection(name_words)) * 10
        # Matches in tags
        score += len(query_words.intersection(tags_words)) * 5
        # Matches in description
        score += len(query_words.intersection(desc_words)) * 2

        if score > 0:
            scored_tools.append((score, tool))

    # Sort by score descending
    scored_tools.sort(key=lambda x: x[0], reverse=True)

    # Return top 5
    recommendations = [item[1] for item in scored_tools[:5]]
    return jsonify(recommendations)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
