
"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");

  function sendMessage() {
    if (!question.trim()) return;

    setMessages((old) => [
      ...old,
      { role: "user", content: question.trim() },
    ]);
    setQuestion("");
  }

  return (
    <main className="min-h-screen bg-[#111318] text-white flex">
      <aside className="hidden md:flex w-64 bg-[#191b22] p-5 flex-col gap-6">
        <h2 className="text-xl font-bold">✦ Assistant IA</h2>
        <button
          onClick={() => setMessages([])}
          className="border border-gray-600 rounded-xl p-3 text-left hover:bg-gray-700"
        >
          + Nouvelle conversation
        </button>
        <p className="text-gray-500 text-sm">Historique</p>
      </aside>

      <section className="flex-1 flex flex-col min-h-screen">
        <header className="p-5 border-b border-gray-800 font-semibold">
          Assistant IA
        </header>

        <div className="flex-1 w-full max-w-3xl mx-auto p-5 flex flex-col gap-5">
          {messages.length === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="text-5xl mb-5">✦</div>
              <h1 className="text-3xl font-bold mb-3">
                Bonjour !
              </h1>
              <p className="text-gray-400">
                Comment puis-je vous aider aujourd'hui ?
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`max-w-[85%] rounded-2xl p-4 ${
                message.role === "user"
                  ? "bg-blue-600 self-end"
                  : "bg-[#242733] self-start"
              }`}
            >
              {message.content}
            </div>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
          className="w-full max-w-3xl mx-auto p-5"
        >
          <div className="flex gap-3 bg-[#242733] rounded-2xl p-3 border border-gray-700">
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Posez votre question à Assistant IA..."
              className="flex-1 bg-transparent outline-none text-white min-w-0"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 rounded-xl px-5 py-2 font-semibold"
            >
              Envoyer
            </button>
          </div>
          <p className="text-center text-gray-500 text-xs mt-3">
            Les réponses peuvent être préparées par un opérateur humain.
          </p>
        </form>
      </section>
    </main>
  );
}
