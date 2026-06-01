"use client";

import { useEffect, useState } from "react";
import { ApiResponse, Resultado } from "@/types/api";
import Sidebar from "@/components/side-bar";
import MainMap from "@/components/map-view";

export default function Home() {
  const [resultados, setResultados] = useState<Resultado[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const API_ENDPOINT = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/classificar";

    async function consumirApiLocal() {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(API_ENDPOINT);
        if (!response.ok) {
          throw new Error(`Erro de rede: ${response.status} ${response.statusText}`);
        }
        
        const data: ApiResponse = await response.json();
        
        if (data.status === "sucesso") {
          setResultados(data.resultados);
        } else {
          throw new Error("A API retornou um status inesperado.");
        }
      } catch (err) {
        if (err instanceof Error) {
          console.error("Erro ao consumir API:", err);
        setError(err.message || "Não foi possível carregar as informações.");
        }
      } finally {
        setLoading(false);
      }
    }

    consumirApiLocal();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 font-sans">
        <div className="flex flex-col items-center gap-3">
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-zinc-950 dark:border-zinc-700 dark:border-t-zinc-50" />
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Sincronizando dados com a API local...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 font-sans p-4">
        <div className="max-w-md w-full bg-white dark:bg-zinc-900 border border-red-200 dark:border-red-900/30 rounded-xl shadow-lg p-6 text-center">
          <h2 className="text-lg font-bold text-red-600 dark:text-red-400 mb-2">
            Falha na conexão
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 bg-zinc-50 dark:bg-zinc-950 p-3 rounded border text-mono text-xs">
            {error}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="w-full py-2 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm"
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-50 dark:bg-black font-sans">
      {/* Sidebar isolada que consome apenas a lista crua de resultados enviados via Props */}
      <Sidebar resultados={resultados} />

      {/* Visão de mapa acoplada consumindo dinamicamente a mesma lista */}
      <MainMap resultados={resultados} />
    </div>
  );
}