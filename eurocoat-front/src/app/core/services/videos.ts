import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Video {
  public_id: string;
  width: number;
  height: number;
  format: string;
}

@Injectable({
  providedIn: 'root'
})
export class VideosService {

  private apiUrl = 'http://localhost:3000/api/videos';

  constructor(private http: HttpClient) { }

  getVideos(): Observable<Video[]> {
    return this.http.get<Video[]>(this.apiUrl);
  }
}
