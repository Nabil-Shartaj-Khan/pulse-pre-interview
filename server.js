const express = require("express");
const { mockLLM } = require("./mockLLM");
const { actionsStore } = require("./actionsStore");

const app = express();
app.use(express.json());

// whats the context? meeting ended, email received, etc.
app.post("/context-event", async (req, res) => {
  const { type, notes } = req.body;

  if (!type) {
    return res.status(400).json({ error: "Missing 'type' field." });
  }

  // hey llm, given this context, what smart actions should we create?
  const smartActions = mockLLM(type, notes);

  // action saved
  actionsStore.push(...smartActions);

  res.json({
    message: "Smart actions generated.",
    actions: smartActions
  });
});

// all smart actions
app.get("/smart-actions", (req, res) => {
  res.json(actionsStore);
});

// clear store
app.delete("/smart-actions", (req, res) => {
  actionsStore.length = 0;
  res.json({ message: "Cleared." });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Smart Actions API running on http://localhost:${PORT}`);
});
