from flask import Flask, render_template, request, jsonify
import os

app = Flask(__name__)

# Sample interior design data
design_styles = {
    "modern": {
        "name": "Modern Minimalist",
        "description": "Clean lines, neutral colors, and functional furniture",
        "colors": ["#FFFFFF", "#F5F5F5", "#2C2C2C", "#8B7355"],
        "features": ["Open spaces", "Natural light", "Simple furniture", "Minimal decor"]
    },
    "scandinavian": {
        "name": "Scandinavian",
        "description": "Light, airy spaces with cozy textiles and wood elements",
        "colors": ["#FFFFFF", "#F0EDE5", "#8B9F8D", "#C9A87C"],
        "features": ["Light wood", "Soft textiles", "Plants", "Hygge atmosphere"]
    },
    "industrial": {
        "name": "Industrial",
        "description": "Exposed brick, metal fixtures, and raw materials",
        "colors": ["#3E3E3E", "#7D7D7D", "#B87333", "#1C1C1C"],
        "features": ["Exposed brick", "Metal accents", "Open layout", "Vintage furniture"]
    },
    "bohemian": {
        "name": "Bohemian",
        "description": "Eclectic mix of patterns, textures, and global influences",
        "colors": ["#D4A574", "#8B6F47", "#E8C5A5", "#6B5D4F"],
        "features": ["Layered textiles", "Global art", "Plants", "Mixed patterns"]
    }
}

projects = []

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/gallery')
def gallery():
    return render_template('gallery.html')

@app.route('/design-quiz')
def design_quiz():
    return render_template('quiz.html')

@app.route('/api/styles')
def get_styles():
    return jsonify(design_styles)

@app.route('/api/submit-project', methods=['POST'])
def submit_project():
    data = request.json
    project = {
        'name': data.get('name'),
        'email': data.get('email'),
        'style': data.get('style'),
        'budget': data.get('budget'),
        'room': data.get('room')
    }
    projects.append(project)
    return jsonify({'status': 'success', 'message': 'Project submitted successfully!'})

@app.route('/api/quiz-result', methods=['POST'])
def quiz_result():
    data = request.json
    answers = data.get('answers', [])
    
    # Simple scoring logic
    style_scores = {
        "modern": 0,
        "scandinavian": 0,
        "industrial": 0,
        "bohemian": 0
    }
    
    # Score based on answers (simplified logic)
    for answer in answers:
        if answer in ['clean', 'minimal', 'contemporary']:
            style_scores['modern'] += 1
        elif answer in ['cozy', 'light', 'natural']:
            style_scores['scandinavian'] += 1
        elif answer in ['raw', 'urban', 'vintage']:
            style_scores['industrial'] += 1
        elif answer in ['eclectic', 'colorful', 'artistic']:
            style_scores['bohemian'] += 1
    
    # Get top style
    top_style = max(style_scores, key=style_scores.get)
    
    return jsonify({
        'style': top_style,
        'details': design_styles[top_style]
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)