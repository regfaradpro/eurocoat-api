import { Controller, Get } from '@nestjs/common';
import { VideosService } from './videos.service';

@Controller('api/videos')
export class VideosController {
  constructor(private readonly videosService: VideosService) {}

  @Get()
  async getVideos() {
    return this.videosService.getVideos();
  }
}
