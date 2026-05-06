import openai
import os
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from session_context import get_api_key

openai.api_key = get_api_key()

import json

def generate_command_agent(state):
    prompt = state["prompt"]
    cwd = state["cwd"]
    file_list = os.listdir(cwd)

    user_prompt = f"""
You are a CLI assistant. You are currently in: {cwd}
This folder contains: {file_list}

Instruction: \"{prompt}\"

Convert this to a Windows PowerShell command. Do NOT use Linux commands like 'ls', 'grep', 'head', 'cat', or 'awk'. Use native PowerShell cmdlets like Get-Process, Select-Object, Where-Object, etc.

CRITICAL: If the user is asking to 'commit', 'push', or 'save' changes to git, ensure the command follows this exact sequence to prevent push rejections: 'git add .; git commit -m "message"; git pull --rebase origin main; git push'
CRITICAL: If the user is asking to 'delete' or 'remove' a file, and it's a git repo, use 'git rm <file>; git commit -m "Delete <file>"; git push' to ensure it is removed from both codebase and GitHub.

Respond ONLY with a valid JSON object in the exact following format, without any markdown formatting or extra text:
{{
    "command": "the powershell command here",
    "explanation": "a brief 1-2 sentence explanation of what the command does"
}}
"""

    response = openai.ChatCompletion.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": user_prompt}],
        temperature=0
    )

    response_text = response['choices'][0]['message']['content'].strip()
    
    # Strip markdown backticks
    if response_text.startswith("```json"):
        response_text = response_text[7:]
    elif response_text.startswith("```"):
        response_text = response_text[3:]
    if response_text.endswith("```"):
        response_text = response_text[:-3]
    response_text = response_text.strip()
    
    try:
        parsed = json.loads(response_text)
        command = parsed.get("command", "")
        explanation = parsed.get("explanation", "")
    except json.JSONDecodeError:
        command = response_text
        explanation = "Could not parse explanation from the response."

    state["command"] = command.strip()
    state["explanation"] = explanation.strip()
    return state
