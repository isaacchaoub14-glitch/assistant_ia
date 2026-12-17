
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
    <main className="min-h-screen flex bg-[#09090f] text-white">
      <aside className="hidden md:flex w-72 flex-col p-5 bg-[#11111b] border-r border-white/10">
        <h1 className="text-2xl font-bold mb-8">
          ✦ Assistant IA
        </h1>

        <button
          onClick={() => setMessages([])}
          className="rounded-xl p-3 text-left bg-gradient-to-r from-violet-600 to-blue-600"
        >
          + Nouvelle conversation
        </button>

        <p className="text-gray-500 text-sm mt-8">Historique</p>
      </aside>

      <section className="flex-1 flex flex-col min-h-screen">
        <header className="p-5 border-b border-white/10">
          <span className="font-semibold">Assistant IA</span>
          <span className="text-green-400 text-xs ml-3">● En ligne</span>
        </header>

        <div className="flex-1 max-w-3xl w-full mx-auto p-5 flex flex-col gap-5">
          {messages.length === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="text-6xl mb-5 text-violet-400">✦</div>
              <h2 className="text-4xl font-bold mb-4">
                Bonjour !
              </h2>
              <p className="text-gray-400">
                Que souhaitez-vous découvrir aujourd'hui ?
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`max-w-[85%] p-4 rounded-2xl ${
                message.role === "user"
                  ? "self-end bg-gradient-to-r from-violet-600 to-blue-600"
                  : "self-start bg-[#20202e] border border-white/10"
              }`}
            >
              {message.content}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="max-w-3xl w-full mx-auto p-5"
        >
          <div className="flex gap-3 bg-[#181824] border border-white/10 rounded-2xl p-3">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Posez votre question..."
              className="flex-1 min-w-0 bg-transparent outline-none"
            />
            <button className="bg-violet-600 rounded-xl px-5 py-3">
              Envoyer
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
