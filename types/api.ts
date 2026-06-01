export interface AnaliseIA {
  classificação: "DESASTRE" | string;
  confiança: number;
  locais: string[];
}

export interface Noticia {
  data_publicacao: string;
  texto: string;
  url: string;
}

export interface Resultado {
  analise_ia: AnaliseIA;
  noticia: Noticia;
}

export interface ApiResponse {
  resultados: Resultado[];
  status: string;
  total_processado: number;
}