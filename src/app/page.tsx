"use client";

import { gql, useQuery } from "@apollo/client";
import { useState } from "react";

const GET_FAQS = gql`
  query GetFAQs($question: String) {
    faqs(question: $question) {
      id
      question
      answer
    }
  }
`;

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm the UCM FAQ Assistant. Ask me anything about admissions, academics, or campus life!",
    },
  ]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages([...messages, userMessage]);

    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            query GetFAQs($question: String) {
              faqs(question: $question) {
                answer
              }
            }
          `,
          variables: { question: input },
        }),
      });

      const json = await res.json();
      console.log("GraphQL Response:", json);
      const answer =
        json?.data?.faqs?.[0]?.answer ??
        "Sorry, I couldn't find an answer to that.";

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: answer },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Something went wrong." },
      ]);
    }

    setInput("");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 items-center justify-between px-4 py-6">
      <div className="w-full max-w-xl flex-1 overflow-y-auto bg-white rounded shadow p-4 mb-4 space-y-3">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-3 rounded ${
              msg.role === "user"
                ? "bg-blue-100 text-right"
                : "bg-gray-100 text-left"
            }`}
          >
            <span className="block font-medium">
              {msg.role === "user" ? "You" : "Assistant"}:
            </span>
            <p>{msg.content}</p>
          </div>
        ))}
      </div>

      <div className="w-full max-w-xl flex">
        <input
          type="text"
          className="flex-1 border border-gray-300 rounded-l px-4 py-2"
          placeholder="Ask me something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-4 py-2 rounded-r"
        >
          Send
        </button>
      </div>
    </div>
  );
}
