"use client";

import { useMemo } from "react";
import { Map, MapControls, MapMarker, MarkerContent, MarkerPopup } from "./ui/map";
import { Resultado } from "@/types/api";

const LOCALIDADES_BAHIA: Record<string, [number, number]> = {
  "Salvador": [-38.5016, -12.9777],
  "Litoral Norte": [-38.0000, -12.2000],
  "Campo Grande": [-38.5191, -12.9897],
  "Pituba": [-38.4536, -12.9972],
  "Imbuí": [-38.4322, -12.9734],
  "Suburbana": [-38.4870, -12.9050],
  "Uruguai": [-38.4900, -12.9350],
  "Garcia": [-38.5120, -12.9910]
};

interface MainMapProps {
  resultados: Resultado[];
}

export default function MainMap({ resultados }: MainMapProps) {
  const marcadoresMapeados = useMemo(() => {
    const locaisAgrupados: Record<string, { coordenadas: [number, number]; alertas: Resultado[] }> = {};

    resultados.forEach((res) => {
      res.analise_ia.locais.forEach((local) => {
        const coordenadas = LOCALIDADES_BAHIA[local];
        if (coordenadas) {
          if (!locaisAgrupados[local]) {
            locaisAgrupados[local] = { coordenadas, alertas: [] };
          }
          locaisAgrupados[local].alertas.push(res);
        }
      });
    });

    return Object.entries(locaisAgrupados).map(([nomeLocal, dados]) => ({
      id: nomeLocal,
      nome: nomeLocal,
      ...dados,
    }));
  }, [resultados]);

  const viewInicial = {
    center: [-38.5016, -12.9777] as [number, number],
    zoom: 11,
    bearing: 0,
    pitch: 0,
  };

  return (
    <div className="flex-1 h-full w-full relative">
      <Map viewport={viewInicial} className="w-full h-full">
        <MapControls showZoom showCompass showLocate showFullscreen />

        {marcadoresMapeados.map((marcador) => (
          <MapMarker
            key={marcador.id}
            longitude={marcador.coordenadas[0]}
            latitude={marcador.coordenadas[1]}
          >
            <MarkerContent>
              <div className="relative h-6 w-6 rounded-full border-2 border-white bg-red-600 shadow-xl flex items-center justify-center text-xs text-white font-bold animate-pulse">
                {marcador.alertas.length}
              </div>
            </MarkerContent>
            
            <MarkerPopup closeButton>
              <div className="p-1 max-w-sm flex flex-col gap-1">
                <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-50">
                  {marcador.nome}
                </h3>
                <span className="text-[10px] text-zinc-400 block mb-1">
                  {marcador.alertas.length} alerta(s) ativo(s) nesta região
                </span>
                
                <div className="flex flex-col gap-2 max-h-40 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800">
                  {marcador.alertas.map((alerta, i) => (
                    <div key={i} className="pt-1.5 first:pt-0">
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                        {alerta.noticia.texto}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </MarkerPopup>
          </MapMarker>
        ))}
      </Map>
    </div>
  );
}