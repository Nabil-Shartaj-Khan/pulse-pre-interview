// sample mock result, not a real LLM integration

function mockLLM(type, notes = "") {
  if (type === "meeting-ended") {
    return [
      {
        id: Date.now() + "-tasks",
        type: "tasks",
        content: extractTasks(notes),
        status: "suggested"
      },
      {
        id: Date.now() + "-email",
        type: "email-draft",
        content: draftEmail(notes),
        status: "suggested"
      }
    ];
  }

  
  return [
    {
      id: Date.now(),
      type: "generic",
      content: "No specialized suggestions, but event captured.",
      status: "suggested"
    }
  ];
}

function extractTasks(notes) {
  if (!notes) return [];

  //extract lines as tasks
  return notes
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => ({
      title: line,
      createdAt: new Date().toISOString()
    }));
}

function draftEmail(notes) {
  return {
    subject: "Follow-up from our meeting",
    body: `Here’s a quick recap based on our discussion:\n\n${notes}\n\nLet me know if I missed anything.`
  };
}

module.exports = { mockLLM };
