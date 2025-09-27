const express = require("express");
const bodyParser = require("body-parser");

// Example dataset (replace with your actual dataset)
const dataset = {
  "Java Programming": {
    beginner: ["Intro to Java", "Variables", "Control Statements"],
    intermediate: ["OOP Concepts", "Collections", "File Handling"],
    advanced: ["Multithreading", "JVM Internals", "Performance Tuning"],
  },
  "Python": {
    beginner: ["Intro to Python", "Data Types", "Functions"],
    intermediate: ["Modules", "File I/O", "Error Handling"],
    advanced: ["Generators", "Decorators", "Concurrency"],
  },
};

// Simulated AI generation function from dataset
function generateCourseContent(courseName, level = "beginner") {
  if (!dataset[courseName]) {
    return ["Course not found in the dataset."];
  }
  return dataset[courseName][level] || ["No content available for this level."];
}

const app = express();
app.use(bodyParser.json());

// Endpoint to generate course content
app.post("/api/generate-course", (req, res) => {
  const { courseName, level } = req.body;
  if (!courseName) {
    return res.status(400).json({ error: "Course name is required" });
  }

  const selectedLevel = level || "beginner";
  const courseContent = generateCourseContent(courseName, selectedLevel);
  res.json({ courseContent });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

