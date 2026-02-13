import { Injectable } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class VideosService {

    constructor() {
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        });
    }

    async getVideos() {
        const result = await cloudinary.api.resources({
            type: 'upload',
            resource_type: 'video',
            max_results: 50
        });

        return result.resources
            .filter(video => !video.public_id.startsWith('samples/'))
            .map(video => ({
                public_id: video.public_id,
                duration: video.duration,
                width: video.width,
                height: video.height,
                format: video.format,
            }));
    }

}
