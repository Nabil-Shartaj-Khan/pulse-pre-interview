# Context-Triggered Smart Actions (Pulse Pre-Interview Task)

This is a small Node.js + Express API which simulates a new feature idea for Pulse: “Context-Triggered Smart Actions.”

Pulse usually responds to user queries.  
This feature diverts the workflow so Pulse can proactively suggest helpful actions based on context events such as:

- a meeting ending  
- new notes written  
- an email going stale  
- a task remaining untouched  

The API simulates one event: **meeting-ended**.

## How it works

When you POST a meeting-ended event with the meeting notes, the mock LLM:

1. Extracts tasks from bullet points  
2. Generates a follow-up email draft  
3. Stores both as “smart actions”  

You can then fetch all smart actions.

---

## Running the Project

Use terminal and type the following (shows what it does)
-cd smart-actions-pulse (navigate to project)
-npm install (install dependencies)
-npm start
