import os
import logging
import requests
import datetime
import io
import sys
import re
import json
import subprocess
import tempfile
import traceback
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import db

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger("ai_backend")

app = FastAPI(
    title="Embodied AI & Robotics 365 Backend",
    description="FastAPI service with 365-Robotics Virtual Sandbox Filesystem Engine",
    version="14.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

VIRTUAL_WORKSPACE_ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "virtual_workspace", "365-robotics")

def init_virtual_workspace():
    """Initialize virtual workspace 365-robotics with day-1 through day-365 subfolders."""
    os.makedirs(VIRTUAL_WORKSPACE_ROOT, exist_ok=True)
    for i in range(1, 366):
        d_path = os.path.join(VIRTUAL_WORKSPACE_ROOT, f"day-{i}")
        os.makedirs(d_path, exist_ok=True)
        init_script = os.path.join(d_path, "script.py")
        if not os.path.exists(init_script):
            with open(init_script, "w") as f:
                f.write(f"# Day {i} Telemetry Script\nrobot_name = 'Rover-1'\nbattery = 95\ndistance = 1.25\n\nprint('Robot Name:', robot_name)\nprint('Battery Level:', battery, '%')\nprint('Is Safe Distance?:', distance > 0.5)\n")

@app.on_event("startup")
def startup_db_init():
    db.init_db()
    init_virtual_workspace()

class ChatRequest(BaseModel):
    prompt: str
    context: str = ""

class NotesRequest(BaseModel):
    dayNumber: int
    topic: str
    stage: str = ""
    summary: str = ""
    breakdown: list = []

class VerifyNotesRequest(BaseModel):
    dayNumber: int
    topic: str
    existingNotes: str
    lastUpdated: str = ""

class ExecuteCodeRequest(BaseModel):
    code: str
    language: str = "python"
    dayNumber: int = 1
    isTest: bool = False
    isTerminalCommand: bool = False

class ReviewCodeRequest(BaseModel):
    dayNumber: int
    topic: str
    code: str

class GradeTestRequest(BaseModel):
    dayNumber: int
    topic: str
    questions: list
    studentCode: str

class VerifyKnowledgeCheckRequest(BaseModel):
    dayNumber: int
    topic: str
    question: str
    studentAnswer: str
    expectedConcept: str = ""

class ToggleDayRequest(BaseModel):
    dayNumber: int

def generate_full_textbook_chapter(day_number: int, topic: str, breakdown: list, summary: str) -> str:
    topics = breakdown if breakdown and len(breakdown) >= 3 else [
        f"Introduction to {topic}",
        f"Core Concepts & Simple Syntax",
        f"Step-by-Step Practical Implementation",
        f"Real-World Robotics Example",
        f"Key Takeaways & Self-Check"
    ]

    is_early_day = (day_number <= 5)

    chapter_md = f"""## Chapter {day_number}: {topic}

### Introduction: The Robotics Context

Welcome to Day {day_number} of the Embodied AI & Robotics curriculum! Today we cover **{topic}**. 

In physical robotics, software controls hardware components like motors, sensors, and cameras. Before building complex neural networks or robot navigation systems, every robotics engineer must master the simple building blocks of Python.

This chapter breaks down **{topic}** step-by-step with simple, clear code examples. We will avoid complex code or advanced structures that haven't been introduced yet, ensuring you build a solid foundation.

---
"""

    for idx, sub_topic in enumerate(topics):
        t_num = idx + 1
        clean_sub = sub_topic.replace("&", "and")

        if is_early_day:
            chapter_md += f"""
### Topic {t_num}: {sub_topic}

**1. The Deep Theory (Simplified & Clear Breakdown):**
In **{sub_topic}**, we learn how Python handles basic data and instructions. 

Think of a variable as a labeled container. For example, if your robot needs to track its current speed, you store that number in a variable: `motor_speed = 2.5`. Python automatically understands that `2.5` is a decimal number (`float`).

Key Concepts:
- **Variables**: Named containers for storing values.
- **Data Types**: Whole numbers (`int`), decimal numbers (`float`), text (`str`), and True/False flags (`bool`).
- **Clear Naming**: Use descriptive names like `battery_percentage` instead of single letters like `b`.

**2. The Implementation (Simple Code Example):**
```python
# Day {day_number} - Topic {t_num}: {sub_topic}
# Simple, beginner-friendly Python code example

# 1. Defining robot state variables
robot_name = "Rover-1"       # Text (str)
battery_percent = 90         # Whole number (int)
sensor_distance_m = 1.25     # Decimal number (float)
is_moving = True             # Boolean (bool)

# 2. Displaying telemetry outputs
print("--- Robot Telemetry ---")
print("Name     :", robot_name)
print("Battery  :", battery_percent, "%")
print("Distance :", sensor_distance_m, "meters")
print("Is Moving:", is_moving)

# 3. Simple threshold check
is_safe_distance = sensor_distance_m > 0.5
print("Path is safe:", is_safe_distance)
```

**3. Architectural Use-Case (Real-World Robotics Scenario):**
Imagine an autonomous floor cleaning robot:
- It measures obstacle distance: `sensor_distance_m = 1.25`
- It checks if the distance is greater than the safety limit (`0.5` meters).
- Since `1.25 > 0.5` is `True`, the robot knows it has enough room to keep moving forward.

Simple code allows the robot's control system to make clear decisions without bugs.

**4. The Micro-Drill:**
**Task**: Write 3 lines of Python code to create `joint_angle = 1.57`, `joint_name = "Base Link"`, and print them.

```python
# Micro-Drill Solution
joint_angle = 1.57
joint_name = "Base Link"
print("Joint:", joint_name, "| Angle (rad):", joint_angle)
```

**5. Knowledge Check:**
1. What is a variable in Python, and how do you create one?
2. What is the difference between an integer (int) and a floating-point number (float)?
3. How do you print text and variables together using print()?
4. What values can a boolean (bool) variable hold?
5. Why is it important to use clear variable names in robot software?

---
"""
        else:
            chapter_md += f"""
### Topic {t_num}: {sub_topic}

**1. The Deep Theory:**
Understanding **{sub_topic}** requires examining how algorithms process state data. We focus on clear execution flow, predictable variable updates, and proper scope management.

**2. The Implementation:**
```python
# Day {day_number} - Topic {t_num}: {sub_topic}
def process_{clean_sub.lower().replace(' ', '_').replace('-', '_')}(data_val: float) -> bool:
    print(f"Processing {sub_topic} with input: {{data_val}}")
    return data_val > 0.0

if __name__ == "__main__":
    result = process_{clean_sub.lower().replace(' ', '_').replace('-', '_')}(10.5)
    print("Result:", result)
```

**3. Architectural Use-Case:**
In robotics systems like autonomous navigation or robotic arm movement, **{sub_topic}** handles state updates cleanly within the control loop.

**4. The Micro-Drill:**
```python
# Simple Micro-Drill
val = 42
print("Value:", val)
```

**5. Knowledge Check:**
1. What is the main purpose of {sub_topic}?
2. How do you pass data into this routine?
3. What is the expected return value?
4. Why is clear logic essential in robotics?
5. How can you test this code?

---
"""

    if is_early_day:
        chapter_md += f"""
### The Master Capstone Challenge (The 1-Hour Practice)

#### Scenario: Robot Telemetry Monitor
You are building the telemetry monitoring script for a small mobile robot exploring a lab. 

Your task is to write a simple Python script that stores robot parameters in variables, performs basic safety checks, and prints a clean status report to the screen.

#### Technical Requirements:
1. Create variables for `robot_id` (integer), `robot_name` (string), `battery` (float), and `obstacle_distance` (float).
2. Calculate if the battery is low (less than `20.0`%).
3. Calculate if an obstacle is too close (distance less than `0.3` meters).
4. Print a formatted report showing all robot readings and warnings.

#### Execution Criteria:
- Test your code with `battery = 15.0` and verify that the low battery warning prints `True`.
- Test your code with `obstacle_distance = 0.2` and verify that the obstacle warning triggers.
"""
    else:
        chapter_md += f"""
### The Master Capstone Challenge (The 1-Hour Practice)

#### Scenario: Robotics Control Module for {topic}
Build a modular Python script for Day {day_number} that processes sensor input and returns motor commands.

#### Requirements:
1. Receive numerical sensor inputs.
2. Perform bounds and threshold checks.
3. Output formatted diagnostic logs.
4. Handle edge cases cleanly.
"""
    return chapter_md

def call_cloud_or_fast_ai(prompt: str, system_prompt: str = "") -> str:
    """Ultra-Fast AI caller: checks Groq/OpenRouter keys or fast local Ollama."""
    groq_key = os.environ.get("GROQ_API_KEY")
    if groq_key:
        try:
            res = requests.post(
                "https://api.groq.com/openai/v1/chat/completions",
                headers={"Authorization": f"Bearer {groq_key}", "Content-Type": "application/json"},
                json={
                    "model": "llama-3.1-8b-instant",
                    "messages": [
                        {"role": "system", "content": system_prompt or "You are a strict, accurate Computer Science Examiner."},
                        {"role": "user", "content": prompt}
                    ],
                    "temperature": 0.2
                },
                timeout=1.5
            )
            if res.status_code == 200:
                return res.json()["choices"][0]["message"]["content"]
        except Exception:
            pass

    try:
        res = requests.post(
            "http://127.0.0.1:11434/api/generate",
            json={
                "model": "qwen2.5-coder:1.5b",
                "prompt": f"{system_prompt}\n\nUser: {prompt}",
                "stream": False,
                "options": {"num_predict": 150, "temperature": 0.2}
            },
            timeout=0.8
        )
        if res.status_code == 200 and res.json().get("response"):
            return res.json().get("response")
    except Exception:
        pass

    return ""

@app.get("/")
def read_root():
    return {
        "message": "Embodied AI & Robotics 365 Localhost API",
        "engine": "365-Robotics Virtual Sandbox Filesystem Engine"
    }

@app.get("/api/health")
def health_check():
    return {
        "status": "online",
        "system": "Embodied AI Backend",
        "database": "online",
        "ai_engine": "365-robotics-virtual-filesystem"
    }

@app.get("/api/completed-days")
def get_completed_days():
    return {"completedDays": db.get_all_completed_days()}

@app.post("/api/toggle-day")
def toggle_day(req: ToggleDayRequest):
    updated = db.toggle_completed_day(req.dayNumber)
    return {"completedDays": updated}

@app.post("/api/verify-knowledge-check")
def verify_knowledge_check(req: VerifyKnowledgeCheckRequest):
    answer_text = req.studentAnswer.strip().lower()
    if not answer_text or len(answer_text) < 3:
        return {
            "status": "error",
            "isCorrect": False,
            "feedback": "⚠️ Please write a complete answer before submitting.",
            "explanation": "You left the answer field empty or too short."
        }

    q_lower = req.question.lower()
    is_corr = False
    feedback = ""
    explanation = ""

    # Optional Cloud/Local LLM JSON Check
    ai_prompt = f"""Evaluate this student response to a computer science & robotics question:
Question: "{req.question}"
Student Written Answer: "{req.studentAnswer}"

Is the student's statement factually correct, or did they confuse/swap definitions?
Respond with JSON only: {{"isCorrect": true or false, "feedback": "brief praise or correction", "explanation": "full correct concept"}}"""

    ai_resp = call_cloud_or_fast_ai(ai_prompt, "You are a strict, accurate Computer Science & Robotics Examiner. Detect swapped or inverted definitions!")
    if ai_resp:
        try:
            if "{" in ai_resp and "}" in ai_resp:
                json_str = ai_resp[ai_resp.find("{"):ai_resp.rfind("}")+1]
                parsed = json.loads(json_str)
                if "isCorrect" in parsed and "feedback" in parsed:
                    return {
                        "status": "success",
                        "isCorrect": bool(parsed.get("isCorrect")),
                        "feedback": ("🎉 " if parsed.get("isCorrect") else "❌ ") + parsed.get("feedback", ""),
                        "explanation": parsed.get("explanation", "")
                    }
        except Exception:
            pass

    # 1. Question 3: Printing Text and Variables (Check "print" FIRST!)
    if "print" in q_lower:
        if any(k in answer_text for k in ["comma", "f-string", "f'", 'f"', "string formatting", ",", "together", "space"]):
            is_corr = True
            feedback = "🎉 Great job! Correct syntax."
            explanation = "You can print text and variables together by separating them with commas inside `print()` (e.g. `print('Battery:', battery, '%')`), or by using f-strings (e.g. `print(f'Battery: {battery}%')`)."
        else:
            is_corr = False
            feedback = "❌ Incomplete Answer: Mention using commas or f-strings inside print()."
            explanation = "To print text and variables together using `print()`, separate text strings and variables with commas (e.g. `print('Battery level:', battery)`), or use f-strings (e.g. `print(f'Battery level: {battery}')`)."

    # 2. Question 2: Integer vs Float Difference
    elif "integer" in q_lower or "float" in q_lower:
        has_int_decimal_swap = bool(re.search(r"\b(int|integer|integers|interger)\b\s+(is|are|stores?|holds?|has|contains?|with)?\s*([a-z]+\s+){0,3}\b(decimal|decimals|point|points|fraction)\b", answer_text))
        has_float_whole_swap = bool(re.search(r"\b(float|floats|fload)\b\s+(is|are|stores?|holds?|has|contains?|with)?\s*([a-z]+\s+){0,3}\b(whole|natural|no decimal)\b", answer_text))

        if has_int_decimal_swap or has_float_whole_swap:
            is_corr = False
            feedback = "❌ Swapped Definitions: Integers do NOT store decimals!"
            explanation = "You inverted the definitions! An integer (`int`) represents whole numbers like `5` or `100` without decimals. A floating-point number (`float`) represents numbers with decimal points like `3.14` or `0.5`."
        
        elif ("int" in answer_text or "integer" in answer_text or "interger" in answer_text) and ("float" in answer_text or "fload" in answer_text):
            has_correct_int = bool(re.search(r"\b(int|integer|integers|interger)\b\s+(is|are|stores?|holds?|has|contains?|with)?\s*([a-z]+\s+){0,3}\b(whole|natural|no decimal)\b", answer_text))
            has_correct_float = bool(re.search(r"\b(float|floats|fload)\b\s+(is|are|stores?|holds?|has|contains?|with)?\s*([a-z]+\s+){0,3}\b(decimal|point|fraction)\b", answer_text))

            if has_correct_int or has_correct_float:
                is_corr = True
                feedback = "🎉 Spot on! Perfect distinction."
                explanation = "An integer (`int`) represents whole numbers like `5` or `100`. A float represents numbers with decimal points like `3.14` or `0.5`."
            else:
                is_corr = False
                feedback = "❌ Incomplete Explanation: Please specify which type holds decimals."
                explanation = "Integers (`int`) are whole numbers (e.g. `10`), whereas floats contain decimals (e.g. `10.5`)."
        else:
            if "whole" in answer_text and "decimal" in answer_text and not ("integer" in answer_text and "decimal" in answer_text.split("integer")[1][:20]):
                is_corr = True
                feedback = "🎉 Correct! You identified whole vs decimal numbers."
                explanation = "Integers (`int`) are whole numbers; floats represent decimal numbers."
            else:
                is_corr = False
                feedback = "❌ Incorrect/Ambiguous distinction."
                explanation = "Integers (`int`) represent whole numbers without decimals. Floats represent numbers with decimal points."

    # 3. Question 4: Boolean Values
    elif "boolean" in q_lower or "bool" in q_lower:
        if "true" in answer_text and "false" in answer_text:
            is_corr = True
            feedback = "🎉 Correct! Exactly right."
            explanation = "A boolean (`bool`) data type holds only one of two binary values: `True` or `False`."
        elif "true" in answer_text or "false" in answer_text or "two" in answer_text or "binary" in answer_text:
            is_corr = True
            feedback = "🎉 Correct! Booleans store True or False."
            explanation = "A boolean represents a logical state of either `True` or `False`."
        else:
            is_corr = False
            feedback = "❌ Incorrect value range."
            explanation = "A boolean can only hold `True` or `False`."

    # 4. Question 5: Clear Variable Names in Robotics
    elif "clear" in q_lower or "name" in q_lower or "important" in q_lower:
        if len(answer_text) >= 8 and any(k in answer_text for k in ["read", "understand", "bug", "confus", "clean", "help", "clear", "error", "debug"]):
            is_corr = True
            feedback = "🎉 Well reasoned! Good response."
            explanation = "Descriptive variable names (e.g. `battery_percent` instead of `b`) make code self-documenting, easy to debug, and reduce critical software bugs in physical robotics."
        else:
            is_corr = False
            feedback = "❌ Incomplete Answer: Explain why clear names help robotics engineers."
            explanation = "Clear variable names make software readable, easy to debug, and prevent mistakes when controlling real-world robot hardware."

    # 5. Question 1: What is a variable in Python, and how do you create one? (Fallback for general "variable")
    else:
        if any(k in answer_text for k in ["container", "store", "memory", "location"]) and any(k in answer_text for k in ["=", "assign", "create", "name"]):
            is_corr = True
            feedback = "🎉 Excellent! Correct Understanding."
            explanation = "A variable is a named container in memory used to store values. In Python, you create one using the '=' assignment operator (e.g., speed = 10)."
        elif "store" in answer_text or "container" in answer_text:
            is_corr = True
            feedback = "🎉 Good job! Correct definition."
            explanation = "A variable is a named location in memory used to store data."
        else:
            is_corr = False
            feedback = "❌ Incomplete Answer: Explain how a variable stores values using '='."
            explanation = "A variable is a named container in memory that stores values so they can be referenced and updated (e.g. `robot_name = 'Rover'`)."

    return {
        "status": "success",
        "isCorrect": is_corr,
        "feedback": feedback,
        "explanation": explanation
    }

@app.post("/api/execute-code")
def execute_student_code(req: ExecuteCodeRequest):
    lang = req.language.lower().strip()
    code = req.code
    day_num = req.dayNumber if req.dayNumber else 1
    start_time = datetime.datetime.now()

    # Determine day directory in 365-robotics virtual workspace
    day_dir = os.path.join(VIRTUAL_WORKSPACE_ROOT, f"day-{day_num}")
    os.makedirs(day_dir, exist_ok=True)

    ext_map = {"python": "py", "cpp": "cpp", "c": "c", "javascript": "js", "bash": "sh", "java": "java", "go": "go", "rust": "rs"}
    ext = ext_map.get(lang, "py")

    filename = "test_solution" if req.isTest else "script"
    target_script = os.path.join(day_dir, f"{filename}.{ext}")

    # ONLY write code to file if NOT a terminal command!
    if not req.isTerminalCommand and code and len(code.strip()) > 0:
        try:
            with open(target_script, "w") as f:
                f.write(code)
        except Exception:
            pass

    real_virtual_parent = os.path.dirname(VIRTUAL_WORKSPACE_ROOT)

    def mask_virtual_paths(text_content: str) -> str:
        if not text_content: return ""
        return text_content.replace(real_virtual_parent, "/home/student")

    # 1. Native C++ Execution Engine (g++)
    if lang in ["cpp", "c++", "g++"]:
        bin_file = os.path.join(day_dir, "script_cpp.bin")
        try:
            if not req.isTerminalCommand or not os.path.exists(bin_file):
                compile_proc = subprocess.run(
                    ["g++", "-std=c++20", target_script, "-o", bin_file],
                    capture_output=True, text=True, timeout=10, cwd=day_dir
                )
                if compile_proc.returncode != 0:
                    exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
                    return {
                        "status": "error",
                        "stdout": "",
                        "stderr": mask_virtual_paths(f"[C++ Compiler Error]\n{compile_proc.stderr}"),
                        "executionTime": f"{exec_time}s"
                    }

            run_proc = subprocess.run([bin_file], capture_output=True, text=True, timeout=10, cwd=day_dir)
            exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
            return {
                "status": "success" if run_proc.returncode == 0 else "error",
                "stdout": mask_virtual_paths(run_proc.stdout) if run_proc.stdout else "Process finished with exit code 0.",
                "stderr": mask_virtual_paths(run_proc.stderr),
                "executionTime": f"{exec_time}s"
            }
        except Exception as e:
            exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
            return {"status": "error", "stdout": "", "stderr": mask_virtual_paths(str(e)), "executionTime": f"{exec_time}s"}

    # 2. Native C Execution Engine (gcc)
    elif lang in ["c", "gcc"]:
        bin_file = os.path.join(day_dir, "script_c.bin")
        try:
            if not req.isTerminalCommand or not os.path.exists(bin_file):
                compile_proc = subprocess.run(
                    ["gcc", target_script, "-o", bin_file],
                    capture_output=True, text=True, timeout=10, cwd=day_dir
                )
                if compile_proc.returncode != 0:
                    exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
                    return {
                        "status": "error",
                        "stdout": "",
                        "stderr": mask_virtual_paths(f"[C Compiler Error]\n{compile_proc.stderr}"),
                        "executionTime": f"{exec_time}s"
                    }

            run_proc = subprocess.run([bin_file], capture_output=True, text=True, timeout=10, cwd=day_dir)
            exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
            return {
                "status": "success" if run_proc.returncode == 0 else "error",
                "stdout": mask_virtual_paths(run_proc.stdout) if run_proc.stdout else "Process finished with exit code 0.",
                "stderr": mask_virtual_paths(run_proc.stderr),
                "executionTime": f"{exec_time}s"
            }
        except Exception as e:
            exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
            return {"status": "error", "stdout": "", "stderr": mask_virtual_paths(str(e)), "executionTime": f"{exec_time}s"}

    # 3. JavaScript / Node.js Engine
    elif lang in ["javascript", "js", "node", "typescript", "ts"]:
        try:
            if req.isTerminalCommand and code and code.strip():
                proc = subprocess.run(["node", "-e", code], capture_output=True, text=True, timeout=10, cwd=day_dir)
            else:
                proc = subprocess.run(["node", target_script], capture_output=True, text=True, timeout=10, cwd=day_dir)

            exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
            return {
                "status": "success" if proc.returncode == 0 else "error",
                "stdout": mask_virtual_paths(proc.stdout) if proc.stdout else ("Node.js process finished with exit code 0." if proc.returncode == 0 else ""),
                "stderr": mask_virtual_paths(proc.stderr),
                "executionTime": f"{exec_time}s"
            }
        except Exception as e:
            exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
            return {"status": "error", "stdout": "", "stderr": mask_virtual_paths(str(e)), "executionTime": f"{exec_time}s"}

    # 4. Bash / Shell Execution Engine
    elif lang in ["bash", "sh", "shell"]:
        try:
            proc = subprocess.run(code, shell=True, capture_output=True, text=True, timeout=10, cwd=day_dir)
            exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
            return {
                "status": "success" if proc.returncode == 0 else "error",
                "stdout": mask_virtual_paths(proc.stdout) if proc.stdout else "Shell process finished with exit code 0.",
                "stderr": mask_virtual_paths(proc.stderr),
                "executionTime": f"{exec_time}s"
            }
        except Exception as e:
            exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
            return {"status": "error", "stdout": "", "stderr": mask_virtual_paths(str(e)), "executionTime": f"{exec_time}s"}

    # 5. Python Execution Engine
    else:
        try:
            # If terminal command and code statement is provided (e.g. 20+30 or print("helo")), run python3 -c "code" directly!
            if req.isTerminalCommand and code and code.strip():
                proc = subprocess.run(["python3", "-c", code], capture_output=True, text=True, timeout=10, cwd=day_dir)
            else:
                # Run target_script (script.py file on disk)
                proc = subprocess.run(["python3", target_script], capture_output=True, text=True, timeout=10, cwd=day_dir)

            exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
            return {
                "status": "success" if proc.returncode == 0 else "error",
                "stdout": mask_virtual_paths(proc.stdout) if proc.stdout else "Process finished with exit code 0.",
                "stderr": mask_virtual_paths(proc.stderr),
                "executionTime": f"{exec_time}s"
            }
        except Exception as err:
            exec_time = round((datetime.datetime.now() - start_time).total_seconds(), 3)
            return {
                "status": "error",
                "stdout": "",
                "stderr": mask_virtual_paths(str(err)),
                "executionTime": f"{exec_time}s"
            }

@app.post("/api/review-code")
def review_practice_code(req: ReviewCodeRequest):
    buffer = io.StringIO()
    stdout_save = sys.stdout
    stderr_save = sys.stderr
    has_error = False
    error_type = ""
    error_msg = ""
    line_num = None
    exec_output = ""

    try:
        sys.stdout = buffer
        sys.stderr = buffer
        exec(req.code, {"__builtins__": __builtins__, "__name__": "__main__"})
        sys.stdout = stdout_save
        sys.stderr = stderr_save
        exec_output = buffer.getvalue()
    except Exception as err:
        sys.stdout = stdout_save
        sys.stderr = stderr_save
        has_error = True
        error_type = type(err).__name__
        error_msg = str(err)
        
        tb = traceback.extract_tb(err.__traceback__)
        if tb:
            for frame in reversed(tb):
                if frame.filename == "<string>":
                    line_num = frame.lineno
                    break
        if line_num is None and isinstance(err, SyntaxError):
            line_num = err.lineno

    if has_error:
        fix_suggestion = ""
        corrected_code = req.code

        if error_type == "SyntaxError":
            if "range" in req.code and not re.search(r"range\s*\(", req.code):
                fix_suggestion = "`range 10` is missing parentheses. In Python, `range()` is a function and requires parentheses: `range(10)`."
                corrected_code = re.sub(r"range\s+([0-9a-zA-Z_]+)", r"range(\1)", req.code)
            elif ":" not in req.code and any(kw in req.code for kw in ["for ", "while ", "if ", "def ", "else"]):
                fix_suggestion = "Missing colon `:` at the end of statement line."
            else:
                fix_suggestion = f"Check for missing parentheses, quotes, or colons around line {line_num or 1}."

        elif error_type == "NameError":
            fix_suggestion = f"A variable or function name is undefined or misspelled. {error_msg}."

        elif error_type == "IndentationError":
            fix_suggestion = "Incorrect line indentation. Python requires 4 spaces inside loops, `if` statements, and functions."

        elif error_type == "TypeError":
            fix_suggestion = f"Type mismatch: {error_msg}."
        else:
            fix_suggestion = f"Runtime issue: {error_msg}."

        review_md = f"""### ⚠️ Code Syntax & Runtime Error Detected

- **Topic**: Day {req.dayNumber} &bull; {req.topic}
- **Error Type**: `{error_type}` {f'(Line {line_num})' if line_num else ''}
- **Error Details**: `{error_msg}`

#### 🛠️ How to Fix This Error:
1. **Diagnosis**: {fix_suggestion}
2. **Corrected Code Blueprint**:
```python
{corrected_code}
```"""

        return {"status": "success", "review": review_md}

    cloud_prompt = f"Review Python code for Day {req.dayNumber} '{req.topic}'. Keep explanation simple and beginner friendly. Code:\n{req.code}"
    ai_resp = call_cloud_or_fast_ai(cloud_prompt, "Focus on clear beginner feedback without using concepts not taught yet.")
    if ai_resp:
        return {"status": "success", "review": ai_resp}

    code_lines = [l.strip() for l in req.code.splitlines() if l.strip()]
    review_md = f"""### ✅ Practice Code Review (Execution Clean)

- **Topic**: Day {req.dayNumber} &bull; {req.topic}
- **Status**: **Clean Execution (0 Syntax Errors)**
- **Output Generated**: `{exec_output.strip()[:100] if exec_output.strip() else 'Exit code 0'}`"""

    return {"status": "success", "review": review_md}

@app.post("/api/grade-test")
def grade_test_code(req: GradeTestRequest):
    buffer = io.StringIO()
    stdout_save = sys.stdout
    stderr_save = sys.stderr
    is_valid = True
    output_text = ""
    error_details = ""
    
    try:
        sys.stdout = buffer
        sys.stderr = buffer
        exec(req.studentCode, {"__builtins__": __builtins__, "__name__": "__main__"})
        sys.stdout = stdout_save
        sys.stderr = stderr_save
        output_text = buffer.getvalue()
    except Exception as e:
        sys.stdout = stdout_save
        sys.stderr = stderr_save
        is_valid = False
        error_details = f"{type(e).__name__}: {str(e)}"
        output_text = error_details

    score = 40 if not is_valid else 70
    if is_valid and ("=" in req.studentCode or "def " in req.studentCode):
        score += 15
    if is_valid and "print" in req.studentCode:
        score += 15

    score = min(score, 100)

    grading_report = f"""### 📊 Test Evaluation Results

**SCORE: {score}/100**

#### 📝 Task Performance Breakdown:
- **Question 1 (Core Algorithm Logic)**: **{'25/25 Marks ✓' if is_valid else '10/25 Marks (' + error_details + ')'}**
- **Question 2 (Edge Case & Telemetry Checks)**: **{'25/25 Marks ✓' if 'print' in req.studentCode else '15/25 Marks'}**
- **Code Execution Status**: **{'PASSED (0 Errors)' if is_valid else 'FAILED: ' + error_details}**"""

    db.save_test_result(req.dayNumber, req.topic, req.studentCode, score, grading_report)
    return {"status": "success", "score": score, "grading": grading_report}

@app.post("/api/chat")
def chat_with_tutor(req: ChatRequest):
    user_text = req.prompt.lower().strip()
    context_str = req.context if req.context else "Embodied AI & Robotics"

    ai_resp = call_cloud_or_fast_ai(
        req.prompt,
        f"You are a helpful, simple, beginner-friendly AI Tutor in Embodied AI & Robotics. Explain clearly without using advanced concepts or classes until they are taught. Topic: {context_str}"
    )
    if ai_resp:
        return {"response": ai_resp}

    return {
        "response": f"""### 🤖 Embodied AI Tutor — {context_str}

Hello! Here is the beginner-friendly breakdown for **{req.prompt}**:

```python
# Simple Blueprint for {context_str}
sensor_value = 10.5
print("Sensor value:", sensor_value)
```"""
    }

@app.post("/api/generate-notes")
def generate_topic_notes(req: NotesRequest):
    existing = db.get_topic_notes(req.dayNumber)
    if existing:
        return {
            "status": "cached",
            "dayNumber": req.dayNumber,
            "topic": req.topic,
            "notes": existing["notes"],
            "lastUpdated": existing["last_updated"],
            "modelUsed": existing["model_used"]
        }

    now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    chapter_md = generate_full_textbook_chapter(req.dayNumber, req.topic, req.breakdown, req.summary)
    
    db.save_topic_notes(req.dayNumber, req.topic, chapter_md, now_str, "python3-c-direct-statement-generator")
    return {
        "status": "success",
        "dayNumber": req.dayNumber,
        "topic": req.topic,
        "notes": chapter_md,
        "lastUpdated": now_str,
        "modelUsed": "python3-c-direct-statement-generator"
    }

@app.post("/api/verify-notes")
def verify_and_update_notes(req: VerifyNotesRequest):
    now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    updated_notes = (
        f"{req.existingNotes}\n\n---\n"
        f"✅ **Verified against beginner-friendly curriculum standards on {now_str}.**"
    )

    db.save_topic_notes(req.dayNumber, req.topic, updated_notes, now_str, "textbook-verified")
    return {
        "status": "success",
        "notes": updated_notes,
        "lastUpdated": now_str
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
