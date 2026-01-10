import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContentService {

  constructor(private http: HttpClient) { }

  getLatestProject(): Observable<any> {
    // [DATABASE]: İleride veritabanından 'ORDER BY date DESC LIMIT 1' sorgusuyla çekilecek.

    // ŞİMDİLİK: JSON dosyasından okuyup sıralıyoruz.
    return this.http.get<any[]>('/assets/data/projects.json').pipe(
      map(projects => {
        if (!projects || projects.length === 0) return null;
        // Tarihe göre sırala (Yeniden eskiye) ve ilkini al
        return projects.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
      })
    );
  }

  getLatestBlog(): Observable<any> {
    // [DATABASE]: İleride veritabanından en son yazılan blog postunu çekeceğiz.

    // ŞİMDİLİK: JSON dosyasından okuyoruz.
    return this.http.get<any[]>('/assets/data/posts.json').pipe(
      map(posts => {
        if (!posts || posts.length === 0) return null;
        return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
      })
    );
  }
}
