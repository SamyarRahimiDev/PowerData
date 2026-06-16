from flask import Flask, render_template, jsonify

app = Flask(__name__)

energy = 100
data = 100

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/connect")
def connect():
    return jsonify({
        "message": "اتصال با موفقیت برقرار شد."
    })

@app.route("/reset")
def reset():

    global energy
    global data

    energy = 100
    data = 100

    return jsonify({
        "energy": energy,
        "data": data,
        "status": "فعال",
        "warning": ""
    })

@app.route("/consume")
def consume():

    global energy
    global data

    warning = ""
    status = "فعال"

    if energy > 20:

        energy -= 1

        if energy > 40:
            data -= 0.1

        elif energy > 20:
            data -= 1.5
            warning = "هشدار: مصرف بیشتر از الگو!"

    else:

        energy = max(0, energy)
        data = 0

        warning = "هشدار: دیتا قطع شد!"
        status = "قطع شده"

    return jsonify({
        "energy": round(energy),
        "data": round(data),
        "warning": warning,
        "status": status
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)