import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function testGroq() {
  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: "Hello Groq"
      }
    ],
    model: "llama-3.3-70b-versatile",
  });

  console.log(completion.choices[0].message.content);
}

testGroq();