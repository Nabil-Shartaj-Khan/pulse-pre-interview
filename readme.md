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
-npm start (to start the project)

# Smart Actions API - Endpoints

This section describes the API endpoints for the Context-Triggered Smart Actions MVP.

---

## **POST /context-event**

Simulates a context event (e.g., a meeting ending) and generates smart actions.

**Request Body Example:**

```json
{
  "type": "meeting-ended",
  "notes": "- finalize landing page\n- check API limits\n- send timeline to marketing"
}

**Sample Response:**

{
  "message": "Smart actions generated.",
  "actions": [
    {
      "id": "1701234567890-tasks",
      "type": "tasks",
      "content": [
        {"title": "finalize landing page", "createdAt": "2025-11-18T00:00:00Z"},
        {"title": "check API limits", "createdAt": "2025-11-18T00:00:00Z"},
        {"title": "send timeline to marketing", "createdAt": "2025-11-18T00:00:00Z"}
      ],
      "status": "suggested"
    },
    {
      "id": "1701234567890-email",
      "type": "email-draft",
      "content": {
        "subject": "Follow-up from our meeting",
        "body": "Here’s a quick recap based on our discussion:\n\n- finalize landing page\n- check API limits\n- send timeline to marketing\n\nLet me know if I missed anything."
      },
      "status": "suggested"
    }
  ]
}

**GET /smart-actions
**
Returns all currently stored smart actions.

Response Example:
[
  {
    "id": "1701234567890-tasks",
    "type": "tasks",
    "content": [
      {"title": "finalize landing page", "createdAt": "2025-11-18T00:00:00Z"},
      {"title": "check API limits", "createdAt": "2025-11-18T00:00:00Z"},
      {"title": "send timeline to marketing", "createdAt": "2025-11-18T00:00:00Z"}
    ],
    "status": "suggested"
  },
  {
    "id": "1701234567890-email",
    "type": "email-draft",
    "content": {
      "subject": "Follow-up from our meeting",
      "body": "Here’s a quick recap based on our discussion:\n\n- finalize landing page\n- check API limits\n- send timeline to marketing\n\nLet me know if I missed anything."
    },
    "status": "suggested"
  }
]

**DELETE /smart-actions**

Clears all stored smart actions (useful for testing).

Response Example:

{
  "message": "Cleared."
}
