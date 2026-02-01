from flask import Flask, request, jsonify, send_from_directory, g
import sqlite3, json, os

BASE = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE, "database.db")

app = Flask(__name__, static_folder=BASE, template_folder=BASE)

def get_db():
    if 'db' not in g:
        g.db = sqlite3.connect(DB_PATH)
        g.db.row_factory = sqlite3.Row
    return g.db

@app.teardown_appcontext
def close_db(exception):
    db = g.pop('db', None)
    if db is not None:
        db.close()

def init_db():
    db = sqlite3.connect(DB_PATH)
    c = db.cursor()
    c.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT,
        email TEXT,
        words_learned INTEGER DEFAULT 0,
        quizzes_completed INTEGER DEFAULT 0,
        quiz_history TEXT DEFAULT '[]'
    )
    """)
    db.commit()
    db.close()

init_db()

@app.route('/', defaults={'path':'index.html'})
@app.route('/<path:path>')
def static_proxy(path):
    full = os.path.join(BASE, path)
    if os.path.isfile(full):
        return send_from_directory(BASE, path)
    return send_from_directory(BASE, 'index.html')

@app.route('/api/signup', methods=['POST'])
def api_signup():
    data = request.get_json(force=True)
    username = data.get('username')
    password = data.get('password')
    email = data.get('email','')
    if not username or not password:
        return jsonify({'status':'error','msg':'Missing username or password'}), 400
    db = get_db()
    try:
        db.execute('INSERT INTO users (username,password,email) VALUES (?,?,?)', (username,password,email))
        db.commit()
        return jsonify({'status':'ok','msg':'Account created'})
    except sqlite3.IntegrityError:
        return jsonify({'status':'error','msg':'Username already exists'}), 400

@app.route('/api/login', methods=['POST'])
def api_login():
    data = request.get_json(force=True)
    username = data.get('username')
    password = data.get('password')
    db = get_db()
    row = db.execute('SELECT * FROM users WHERE username=?', (username,)).fetchone()
    if row and row['password'] == password:
        return jsonify({'status':'ok','msg':'Login successful'})
    return jsonify({'status':'error','msg':'Invalid username or password'}), 401

@app.route('/api/get_progress/<username>', methods=['GET'])
def api_get_progress(username):
    db = get_db()
    row = db.execute('SELECT words_learned, quizzes_completed, quiz_history FROM users WHERE username=?', (username,)).fetchone()
    if not row:
        return jsonify({'error':'User not found'}), 404
    try:
        history = json.loads(row['quiz_history']) if row['quiz_history'] else []
    except Exception:
        history = []
    return jsonify({'words_learned': row['words_learned'], 'quizzes_completed': row['quizzes_completed'], 'quiz_history': history})

@app.route('/api/update_progress', methods=['POST'])
def api_update_progress():
    data = request.get_json(force=True)
    username = data.get('username')
    words = data.get('words_learned', 0)
    quizzes = data.get('quizzes_completed', 0)
    history = data.get('quiz_history', [])
    db = get_db()
    db.execute('UPDATE users SET words_learned=?, quizzes_completed=?, quiz_history=? WHERE username=?', (words, quizzes, json.dumps(history), username))
    db.commit()
    return jsonify({'status':'ok'})

if __name__ == '__main__':
    app.run(debug=True)
