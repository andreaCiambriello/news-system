import { Component, computed, inject, signal } from '@angular/core';
import { NewsService } from '../../services/news.service';
import { NewsMobileBase } from '../../models/news';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatIconModule} from '@angular/material/icon';
import {MatListModule} from '@angular/material/list';
import { FavoritesService } from '../../services/favorites.service';
import { NgStyle } from '@angular/common';
import {MatPaginatorModule} from '@angular/material/paginator';
import { MatIconButton } from "@angular/material/button";

@Component({
  selector: 'app-news-list',
  imports: [
    FormsModule,
    DatePipe,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatListModule,
    NgStyle,
    MatPaginatorModule,
    MatIconButton
],
  templateUrl: './news-list.component.html',
  styleUrl: './news-list.component.scss'
})
export class NewsListComponent {

  private newsService = inject(NewsService);
  news = signal<NewsMobileBase[]>([]);
  loading = this.newsService.loading;
  error = this.newsService.error;
  private router = inject(Router);
  favoritesService = inject(FavoritesService);

  query = signal('');
  page = signal(1);
  pageSize = 10;
  
  constructor() {
    this.newsService.getAllNews().subscribe({
      next: (data) => {
        this.news.set(data);
      },
      error: (error) => {
        console.error('There was an error!', error);
      }
    });
  }

  // filtered + pagination usando computed signals
  filtered = computed(() => {
    const q = this.query()?.toLowerCase().trim() || '';
    const list = this.news() || [];
    if (!q) return list.slice();
    return list.filter(n =>
      (n.title || '').toLowerCase().includes(q)
    );
  });

  paged = computed(() => {
    const current = Math.max(1, this.page());
    const start = (current - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });

  goToNews(id: string | number) {
    this.router.navigate(['/news', id]);
  }

  setPage(n: number) { this.page.set(n); }

  get totalPages(): number {
    return Math.ceil(this.filtered().length / this.pageSize);
  }

  toggleFav(id: string | number, event: MouseEvent) {
    event.stopPropagation();
    this.favoritesService.toggle(id);
  }

}
