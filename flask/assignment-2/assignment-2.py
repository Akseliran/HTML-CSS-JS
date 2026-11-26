from flask import Flask, request
import json

app = Flask(__name__)

def load_dictionary():
    with open("dictionary.json", encoding="utf-8") as file:
        return json.load(file)

    
@app.route("/translate/<string:word>")
def translate(word):
    dictionary = load_dictionary()
    key = word.lower()

    if key in dictionary:
        return {"English": key, "Finnish": dictionary[key]}

    return {"error": "Word not found"}, 404


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)
