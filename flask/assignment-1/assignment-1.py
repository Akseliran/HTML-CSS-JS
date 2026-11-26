from flask import Flask, request

app = Flask(__name__)
@app.route('/prime_number/<int:n>')

def isPrime(n):
    prime = True

    if n <= 1:
        prime = False
    else:
        for i in range(2, int(n ** 0.5) + 1):
            if n % i == 0:
                prime = False
                break

    return {"Number": n, "isPrime": prime}


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)