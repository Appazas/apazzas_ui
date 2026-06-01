"use client";

import { useState } from "react";
import { Resultado } from "@/types/api";

interface SidebarProps {
  resultados: Resultado[];
  onSelectNews?: (resultado: Resultado) => void;
}

export default function Sidebar({ resultados, onSelectNews }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden fixed top-4 left-4 z-[40] p-2.5 bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-800 hover:scale-105 transition-transform"
          aria-label="Abrir menu de alertas"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      )}import { Resultado } from "@/types/api";

interface SidebarProps {
  resultados: Resultado[];
  onSelectNews?: (resultado: Resultado) => void;
}

export default function Sidebar({ resultados, onSelectNews }: SidebarProps) {
  return (
    <aside className="w-80 border-r border-zinc-200 dark:border-zinc-800 h-full flex flex-col bg-white dark:bg-zinc-950 overflow-y-auto p-4 gap-4 flex-shrink-0">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
          Alertas no último mês:
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Total de ocorrências: {resultados.length}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {resultados.map((item, idx) => (
          <div
            key={idx}
            onClick={() => onSelectNews?.(item)}
            className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 cursor-pointer transition-colors flex flex-col gap-2"
          >
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400 uppercase tracking-wider">
                {item.analise_ia.classificação}
              </span>
              <span className="text-xs font-medium text-zinc-500">
                {(item.analise_ia.confiança * 100).toFixed(1)}% conf.
              </span>
            </div>

            <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 line-clamp-3">
              {item.noticia.texto}
            </p>

            <div className="flex flex-wrap gap-1 mt-1">
              {item.analise_ia.locais.map((local, lIdx) => (
                <span
                  key={lIdx}
                  className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-600 dark:text-zinc-400 font-medium"
                >
                  {local}
                </span>
              ))}
            </div>

            <a
              href={item.noticia.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline mt-1 self-start"
              onClick={(e) => e.stopPropagation()} 
            >
              Ver notícia original →
            </a>
          </div>
        ))}
      </div>
    </aside>
  );
}

      
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/60 z-[40] transition-opacity" 
          onClick={() => setIsOpen(false)}
        />
      )}

      
      <aside 
        className={`
          fixed md:static inset-y-0 left-0 z-[50]
          w-80 border-r border-zinc-200 dark:border-zinc-800 h-full flex flex-col bg-white dark:bg-zinc-950 overflow-y-auto p-4 gap-4 flex-shrink-0
          transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              Alertas no último mês:
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Total de ocorrências: {resultados.length}
            </p>
          </div>

          
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden p-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label="Fechar menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
        </div>

        
        <div className="flex flex-col gap-3">
          {resultados.map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                onSelectNews?.(item);
                setIsOpen(false);
              }}
              className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 cursor-pointer transition-colors flex flex-col gap-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400 uppercase tracking-wider">
                  {item.analise_ia.classificação}
                </span>
                <span className="text-xs font-medium text-zinc-500">
                  {(item.analise_ia.confiança * 100).toFixed(1)}% conf.
                </span>
              </div>

              <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 line-clamp-3">
                {item.noticia.texto}
              </p>

              <div className="flex flex-wrap gap-1 mt-1">
                {item.analise_ia.locais.map((local, lIdx) => (
                  <span
                    key={lIdx}
                    className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-600 dark:text-zinc-400 font-medium"
                  >
                    {local}
                  </span>
                ))}
              </div>

              <a
                href={item.noticia.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline mt-1 self-start"
                onClick={(e) => e.stopPropagation()} 
              >
                Ver notícia original →
              </a>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}