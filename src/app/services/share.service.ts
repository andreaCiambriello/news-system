import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ShareService {

  constructor() { }

  share(item: any) {
    if (navigator.share) {
      navigator.share({
        title: item.title ?? '',
        text: item.shortDescription ?? '',
        url: window.location.href
      }).then(() => {
        console.log('Thanks for sharing!');
      })
      .catch(console.error);
    } else {
      alert('Web Share API not supported in this browser.');
    }
  }
}
