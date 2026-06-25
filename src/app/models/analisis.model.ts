export interface AnalisisPdf {
  archivo: string;
  autor: string;
  cantidad_imagenes: number;
  cantidad_texto: number;
  clasificacion: string;
  idioma: string;
  paginas: number;
  productor: string;
  recomendaciones: string[];
  score: number;
  score_ocr: number;
  texto_extraible: string;
  titulo: string;
  ml_prediccion: string;

}