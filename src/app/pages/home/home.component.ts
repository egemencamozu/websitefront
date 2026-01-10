import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../core/services/content.service';
import { ExternalApiService } from '../../core/services/external-api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  // HTML tarafında hata almamak için boş objelerle başlatıyoruz
  musicData: any = null;
  steamData: any = null;
  latestProject: any = null;
  latestBlog: any = null;

  // Typewriter variables
  fullText: string = "Selam, ben Melih.";
  typedText: string = "";
  showContent: boolean = false;
  private typeSpeed: number = 100; // ms per char

  constructor(
    private contentService: ContentService,
    private externalService: ExternalApiService
  ) { }

  ngOnInit(): void {
    // Start typewriter effect
    this.startTypewriter();

    // [PERFORMANS]: İleride bu çağrılar paralel yapılabilir (forkJoin ile).

    // Müzik verisini yükle
    this.externalService.getMusicStatus().subscribe(data => {
      this.musicData = data;
    });

    // Steam verisini yükle
    this.externalService.getSteamStatus().subscribe(data => {
      this.steamData = data;
    });

    // En son projeyi yükle
    this.contentService.getLatestProject().subscribe(data => {
      this.latestProject = data;
    });

    // En son blog yazısını yükle
    this.contentService.getLatestBlog().subscribe(data => {
      this.latestBlog = data;
    });
  }

  private startTypewriter() {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < this.fullText.length) {
        this.typedText += this.fullText.charAt(currentIndex);
        currentIndex++;
      } else {
        clearInterval(interval);
        // Wait a bit before showing content
        setTimeout(() => {
          this.showContent = true;
        }, 500);
      }
    }, this.typeSpeed);
  }
}
