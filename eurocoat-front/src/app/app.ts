import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VideosService, Video } from './core/services/videos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],  // ⚠️ IMPORTANT
  templateUrl: './app.html',
})
export class AppComponent implements OnInit {

  videos: Video[] = [];

  constructor(private videosService: VideosService) {}

  ngOnInit(): void {
    this.videosService.getVideos().subscribe(data => {
      this.videos = data;
      console.log('VIDEOS:', this.videos);
    });
  }

  getVideoUrl(publicId: string): string {
    return `https://res.cloudinary.com/dupcar9en/video/upload/f_auto,q_auto,vc_auto/${publicId}`;
  }
}
