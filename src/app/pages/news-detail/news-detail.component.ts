import { Component, inject } from '@angular/core';
import { NewsService } from '../../services/news.service';
import { ActivatedRoute } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { AsyncPipe, DatePipe, NgStyle } from '@angular/common';
import { FavoritesService } from '../../services/favorites.service';
import {MatIconModule} from '@angular/material/icon';
import { MatChipSet } from "@angular/material/chips";
import { MatChip } from "@angular/material/chips";
import { MatSpinner } from '@angular/material/progress-spinner';
import {MatCardModule} from '@angular/material/card';
import { MatDivider } from "@angular/material/divider";
import { MatIconButton } from "@angular/material/button";
import { ShareService } from '../../services/share.service';

@Component({
  selector: 'app-news-detail',
  imports: [
    AsyncPipe,
    DatePipe,
    MatIconModule,
    NgStyle,
    MatChipSet,
    MatChip,
    MatSpinner,
    MatCardModule,
    MatDivider,
    MatIconButton
],
  templateUrl: './news-detail.component.html',
  styleUrl: './news-detail.component.scss'
})
export class NewsDetailComponent {

  private newsService = inject(NewsService);
  private route = inject(ActivatedRoute);
  favoritesService = inject(FavoritesService);
  private shareService = inject(ShareService);

  loading = this.newsService.loading;
  error = this.newsService.error;

  item$ = this.route.params.pipe(
    map(p => p['id']),
    switchMap(id => this.newsService.getNewsById(id))
  )

  share(item: any) {
    this.shareService.share({
      title: item.title ?? '',
      text: item.shortDescription ?? '',
      url: window.location.href
    })
  }

}
