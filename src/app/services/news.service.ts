import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { NewsMobile, NewsMobileBase, NewsMobileBaseContinuationTokenFilterResult } from '../models/news';
import { catchError, finalize, map, of, tap } from 'rxjs';
import { environment } from '../../environments/environments';


@Injectable({
  providedIn: 'root'
})
export class NewsService {

  private http = inject(HttpClient);
  private baseUrl = environment.url;    // da mettere in un .env

  // cache in-memory
  private itemCache = new Map<string | number, NewsMobile>();       // per singole notizie: Map<id, NewsItem>
  private listCache: NewsMobileBase[] | null = null;                // per la lista completa

  public loading = signal(false);
  public error = signal<string | null>(null);

  // quando passo true come argomento, forza il refresh della cache
  getAllNews(force = false) {
    if (!force && this.listCache) {
      return of(this.listCache);
    }
    this.loading.set(true);
    this.error.set(null);
    return this.http.get<NewsMobileBaseContinuationTokenFilterResult>(`${this.baseUrl}/mobile`).pipe(
      // rimappo la response
      map(response => response.items ?? []),
      // memorizza nella cache la lista completa
      tap(items => {
        this.listCache = items;
      }),
      catchError(error => {
        if (error.status === 404) {
          this.error.set('Lista di notizie non trovata');
        } else {
          this.error.set('Errore imprevisto nel recupero della lista di notizie');
        }
        return of([]);
      }),
      finalize(() => this.loading.set(false))
    );
  }

  // gestire la cache delle singole notizie solo quando si entra in una notizie e poi la si vuole riaprire
  getNewsById(id: string | number, force = false) {
    if (!force && this.itemCache.has(id)) {
      return of(this.itemCache.get(id)!);
    }
    this.loading.set(true);
    this.error.set(null);
    return this.http.get<NewsMobile>(`${this.baseUrl}/${id}/mobile`).pipe(
      // memorizza nella cache le singole notizie
      tap(item => this.itemCache.set(id, item)),
      catchError(error => {
        if (error.status === 404) {
          this.error.set(`Notizia con id ${id} non trovata`);
        } else {
          this.error.set('Errore imprevisto nel recupero della notizia');
        }
        return of(null);
      }),
      finalize(() => this.loading.set(false))
    );
  }

}
