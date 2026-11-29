import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Livro, LivroApiResponse } from '../models/livro';

@Injectable({
  providedIn: 'root'
})
export class LivrosService {
  private readonly apiUrl = 'https://potterapi-fedeperin.vercel.app/en/books';

  constructor(private http: HttpClient) {}

  /**
   * Obtém a lista de livros da PotterAPI.
   * O ano de publicação é extraído da string textual de releaseDate.
   */
  getLivros(): Observable<Livro[]> {
    return this.http.get<LivroApiResponse[]>(this.apiUrl).pipe(
      map(livrosApi => livrosApi.map(item => ({
        id: item.number || item.index,
        title: item.title,
        ano: this.extrairAno(item.releaseDate),
        cover: item.cover
      })))
    );
  }

  /**
   * Extrai os 4 dígitos do ano a partir de formatos textuais como "Jun 26, 1997" ou "1997".
   */
  private extrairAno(dataTexto: string): string {
    if (!dataTexto) return 'N/A';
    const match = dataTexto.match(/\b(19\d{2}|20\d{2})\b/);
    if (match) {
      return match[0];
    }
    // Fallback: se houver vírgula, pega a última parte limpa
    const partes = dataTexto.split(',');
    return partes.length > 1 ? partes[partes.length - 1].trim() : dataTexto.trim();
  }
}
