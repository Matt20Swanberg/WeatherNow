from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/')
def index():
    return "WeatherNow API is running!"

@app.route('/api/test')
def test():
    return jsonify({"message": "WeatherNow API is working!"})

if __name__ == '__main__':
    app.run(port=5555, debug=True)