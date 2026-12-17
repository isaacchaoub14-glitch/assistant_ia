
"use client";

import { useState } from "react";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [connected, setConnected] = useState(false);

  return (
    <main className="min-h-screen bg-[#111318] text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-3">
          ✦ Assistant IA — Administration
        </h1>

        {!connected ? (
          <div className="bg-[#20232c] p-6 rounded-2xl mt-10">
            <h2 className="text-xl mb-4">Connexion administrateur</h2>
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl bg-[#111318] border border-gray-600 mb-4"
            />
            <button
              onClick={() => alert("La connexion sécurisée Supabase reste à configurer.")}
              className="bg-blue-600 rounded-xl px-5 py-3"
            >
              Se connecter
            </button>
            <p className="text-gray-400 text-sm mt-4">
              Accès administrateur en cours de configuration.
            </p>
          </div>
        ) : (
          <p>Bienvenue dans votre espace administrateur.</p>
        )}
      </div>
    </main>
  );
}
