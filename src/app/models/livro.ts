export interface LivroApiResponse {
  number: number;
  title: string;
  originalTitle?: string;
  releaseDate: string;
  description?: string;
  pages?: number;
  cover: string;
  index: number;
}

export interface Livro {
  id: number;
  title: string;
  ano: string;
  cover: string;
}
