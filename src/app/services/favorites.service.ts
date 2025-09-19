import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private STORAGE_KEY = 'news_favorites_v1';
  public favorites = signal<Set<string | number>>(new Set());

  constructor() {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (raw) {
      try {
        const arr = JSON.parse(raw) as Array<string | number>;
        this.favorites.set(new Set(arr));
      } catch {
        this.favorites.set(new Set());
      }
    }
  }

  toggle(id: string | number) {
    const set = new Set(this.favorites());
    if (set.has(id)) {
      set.delete(id);
    } else {
      set.add(id);
    }
    this.favorites.set(set);
    this.save();
  }

  isFav(id: string | number) {
    return this.favorites().has(id);
  }

  private save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(Array.from(this.favorites())));
  }
}
