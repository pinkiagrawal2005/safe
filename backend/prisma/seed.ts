
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const curatedQuestions = [
  // TECHNICAL - MEDIUM
  {
    question_type: "Technical",
    question_text: "What is the difference between let, const, and var in JavaScript?",
    correct_answer: "var is function-scoped, while let and const are block-scoped. let allows reassignment, whereas const does not allow reassignment.",
    explanation: "These keywords differ in scope, hoisting behavior, and reassignment rules.",
    marks: 5,
    difficulty_level: "Medium",
    topic: "JavaScript",
  },
  {
    question_type: "Technical",
    question_text: "Explain the event loop in JavaScript.",
    correct_answer: "The event loop coordinates the call stack and task queues, allowing asynchronous callbacks to execute when the call stack becomes empty.",
    explanation: "It enables JavaScript to handle asynchronous operations despite its single-threaded execution model.",
    marks: 5,
    difficulty_level: "Medium",
    topic: "JavaScript",
  },
  {
    question_type: "Technical",
    question_text: "What is the difference between SQL JOIN and LEFT JOIN?",
    correct_answer: "An INNER JOIN returns matching rows from both tables. A LEFT JOIN returns all rows from the left table and matching rows from the right table, using NULL when there is no match.",
    explanation: "JOIN commonly means INNER JOIN, while LEFT JOIN preserves all left-side records.",
    marks: 5,
    difficulty_level: "Medium",
    topic: "SQL",
  },
  {
    question_type: "Technical",
    question_text: "What is database normalization and why is it important?",
    correct_answer: "Normalization organizes database tables to reduce redundancy and prevent insertion, update, and deletion anomalies.",
    explanation: "Normal forms such as 1NF, 2NF, and 3NF help maintain data consistency.",
    marks: 5,
    difficulty_level: "Medium",
    topic: "DBMS",
  },
  {
    question_type: "Technical",
    question_text: "Explain the difference between authentication and authorization.",
    correct_answer: "Authentication verifies who a user is. Authorization determines what resources or actions that user is allowed to access.",
    explanation: "Login is an authentication process, while role-based access checks are authorization.",
    marks: 5,
    difficulty_level: "Medium",
    topic: "Backend",
  },
  {
    question_type: "Technical",
    question_text: "What is the purpose of middleware in Express.js?",
    correct_answer: "Middleware functions execute during the request-response cycle and can inspect or modify requests, responses, and pass control to the next middleware.",
    explanation: "Middleware is commonly used for authentication, logging, validation, and error handling.",
    marks: 5,
    difficulty_level: "Medium",
    topic: "Node.js",
  },

  // TECHNICAL - EASY
  {
    question_type: "Technical",
    question_text: "What is the difference between an array and an object in JavaScript?",
    correct_answer: "An array stores ordered elements accessed by index, while an object stores properties accessed using keys.",
    explanation: "Both are used to organize data but serve different structural purposes.",
    marks: 5,
    difficulty_level: "Easy",
    topic: "JavaScript",
  },
  {
    question_type: "Technical",
    question_text: "What is a primary key in a database?",
    correct_answer: "A primary key uniquely identifies each record in a table and cannot contain NULL values.",
    explanation: "It maintains entity integrity and provides a reliable way to identify records.",
    marks: 5,
    difficulty_level: "Easy",
    topic: "DBMS",
  },
  {
    question_type: "Technical",
    question_text: "What is an HTTP GET request used for?",
    correct_answer: "GET requests retrieve a representation of a resource from a server.",
    explanation: "GET is intended for reading data and should not modify server state.",
    marks: 5,
    difficulty_level: "Easy",
    topic: "API",
  },

  // TECHNICAL - HARD
  {
    question_type: "Technical",
    question_text: "How would you prevent race conditions when multiple requests update the same database record?",
    correct_answer: "Use transactions with appropriate isolation levels, row-level locking, optimistic concurrency control, or version columns depending on the use case.",
    explanation: "Concurrency control prevents conflicting updates and inconsistent data.",
    marks: 5,
    difficulty_level: "Hard",
    topic: "Database",
  },
  {
    question_type: "Technical",
    question_text: "Explain how JWT-based authentication works with refresh tokens.",
    correct_answer: "A user authenticates and receives a short-lived access token and a longer-lived refresh token. The access token authorizes requests, while the refresh token obtains a new access token after expiry.",
    explanation: "Refresh tokens should be securely stored, rotated, and revocable.",
    marks: 5,
    difficulty_level: "Hard",
    topic: "Authentication",
  },
  {
    question_type: "Technical",
    question_text: "How would you design pagination for an API handling millions of database records?",
    correct_answer: "Cursor-based pagination using indexed and stable ordering fields is generally suitable for large datasets.",
    explanation: "It avoids the increasing scan cost and instability that can occur with large OFFSET values.",
    marks: 5,
    difficulty_level: "Hard",
    topic: "API Design",
  },

  // HR - MEDIUM
  {
    question_type: "HR",
    question_text: "Tell me about a challenging situation you faced while working in a team.",
    correct_answer: "Describe the situation, your responsibility, the actions you took, and the outcome using the STAR method.",
    explanation: "A structured answer demonstrates teamwork, ownership, and problem-solving.",
    marks: 5,
    difficulty_level: "Medium",
    topic: "Teamwork",
  },
  {
    question_type: "HR",
    question_text: "How do you handle disagreements with your teammates?",
    correct_answer: "Listen to different perspectives, discuss the issue objectively, evaluate options, and work toward a solution aligned with the team's goals.",
    explanation: "This demonstrates communication, collaboration, and conflict resolution.",
    marks: 5,
    difficulty_level: "Medium",
    topic: "Conflict Resolution",
  },
  {
    question_type: "HR",
    question_text: "How do you prioritize tasks when you have multiple deadlines?",
    correct_answer: "Evaluate urgency and impact, break work into smaller tasks, set priorities, and communicate early if deadlines are at risk.",
    explanation: "Effective prioritization demonstrates organization and accountability.",
    marks: 5,
    difficulty_level: "Medium",
    topic: "Time Management",
  },
  {
    question_type: "HR",
    question_text: "Describe a mistake you made and what you learned from it.",
    correct_answer: "Explain a genuine mistake, take responsibility, describe how you corrected it, and share the lesson you applied afterward.",
    explanation: "Interviewers look for accountability and willingness to learn.",
    marks: 5,
    difficulty_level: "Medium",
    topic: "Self Awareness",
  },

  // HR - EASY
  {
    question_type: "HR",
    question_text: "Tell me about yourself.",
    correct_answer: "Give a concise introduction covering your education, relevant skills, projects, experience, and career goals.",
    explanation: "A focused introduction helps the interviewer understand your background and relevance to the role.",
    marks: 5,
    difficulty_level: "Easy",
    topic: "Introduction",
  },
  {
    question_type: "HR",
    question_text: "What are your key strengths?",
    correct_answer: "Mention two or three genuine strengths and support them with brief examples from academics, projects, or teamwork.",
    explanation: "Specific examples make strengths more credible.",
    marks: 5,
    difficulty_level: "Easy",
    topic: "Strengths",
  },
];

async function main() {
  let inserted = 0;
  let skipped = 0;

  for (const question of curatedQuestions) {
    const existing = await prisma.question_bank.findFirst({
      where: {
        question_text: question.question_text,
        source_type: "CURATED",
      },
    });

    if (existing) {
      skipped++;
      continue;
    }

    await prisma.question_bank.create({
      data: {
        ...question,
        source_type: "CURATED",
        is_verified: true,
      },
    });

    inserted++;
  }

  console.log("Curated Question Bank seeding completed!");
  console.log({ inserted, skipped, total: curatedQuestions.length });
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
