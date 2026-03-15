from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    user_input = request.json["message"].lower()

    if "career" in user_input:
        reply = "You can choose careers like Software Developer, Data Analyst, or AI Engineer."

    elif "skills" in user_input:
        reply = "Important skills are Programming, Problem Solving, Communication, and Data Analysis."

    elif "job" in user_input:
        reply = "You can get jobs in IT companies, startups, or government sectors."

    elif "hello" in user_input or "hi" in user_input:
        reply = "Hello! What can I help you today?"

    else:
        reply = "Not a valid career guidance question."

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)