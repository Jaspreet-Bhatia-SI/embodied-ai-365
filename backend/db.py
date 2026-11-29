import os
import sqlite3
import datetime
import logging

logger = logging.getLogger("ai_backend_db")

DB_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "embodied_ai.db")

def get_connection():
    # Primary SQLite local database engine (zero latency, zero permission errors)
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initializes Database Tables for Completed Days, AI Topic Notes, and Test Submissions."""
    conn = get_connection()
    cursor = conn.cursor()
    
    # 1. Completed Days Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS completed_days (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            day_number INTEGER UNIQUE NOT NULL,
            completed_at TEXT NOT NULL
        );
    """)

    # 2. AI Topic Notes Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS topic_notes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            day_number INTEGER UNIQUE NOT NULL,
            topic TEXT NOT NULL,
            notes TEXT NOT NULL,
            last_updated TEXT NOT NULL,
            model_used TEXT DEFAULT 'local-llm'
        );
    """)

    # 3. Test Submissions & Grading Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS test_submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            day_number INTEGER NOT NULL,
            topic TEXT NOT NULL,
            student_code TEXT NOT NULL,
            score INTEGER DEFAULT 0,
            grading_report TEXT NOT NULL,
            submitted_at TEXT NOT NULL
        );
    """)

    conn.commit()
    conn.close()
    logger.info("Database schema initialized successfully.")

# --- Database API Helpers ---

def get_all_completed_days():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT day_number FROM completed_days ORDER BY day_number ASC;")
    rows = cursor.fetchall()
    conn.close()
    return [r["day_number"] for r in rows]

def toggle_completed_day(day_number: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id FROM completed_days WHERE day_number = ?;", (day_number,))
    exists = cursor.fetchone()
    if exists:
        cursor.execute("DELETE FROM completed_days WHERE day_number = ?;", (day_number,))
    else:
        now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        cursor.execute("INSERT INTO completed_days (day_number, completed_at) VALUES (?, ?);", (day_number, now_str))
    conn.commit()
    conn.close()
    return get_all_completed_days()

def save_topic_notes(day_number: int, topic: str, notes: str, last_updated: str, model_used: str = "local-llm"):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO topic_notes (day_number, topic, notes, last_updated, model_used)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(day_number) DO UPDATE SET
            topic = excluded.topic,
            notes = excluded.notes,
            last_updated = excluded.last_updated,
            model_used = excluded.model_used;
    """, (day_number, topic, notes, last_updated, model_used))
    conn.commit()
    conn.close()

def get_topic_notes(day_number: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT day_number, topic, notes, last_updated, model_used FROM topic_notes WHERE day_number = ?;", (day_number,))
    row = cursor.fetchone()
    conn.close()
    if row:
        return dict(row)
    return None

def save_test_result(day_number: int, topic: str, student_code: str, score: int, grading_report: str):
    conn = get_connection()
    cursor = conn.cursor()
    now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    cursor.execute("""
        INSERT INTO test_submissions (day_number, topic, student_code, score, grading_report, submitted_at)
        VALUES (?, ?, ?, ?, ?, ?);
    """, (day_number, topic, student_code, score, grading_report, now_str))
    conn.commit()
    conn.close()

if __name__ == "__main__":
    init_db()
    print("Database ready.")
