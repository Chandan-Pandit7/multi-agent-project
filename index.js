import express from "express";
import { researcher } from "./agents/researcher.js";
import { summarizer } from "./agents/summarizer.js";
import { executor } from "./agents/executor.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/run-task", async (req, res) => {
  const { task } = req.body;
  console.log(task);

  try {
    const research = await researcher(task);
    const summary = await summarizer(research);
    const result = await executor(summary);

    res.json({ research, summary, result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));