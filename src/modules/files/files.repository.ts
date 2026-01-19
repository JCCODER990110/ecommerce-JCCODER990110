import { Injectable } from '@nestjs/common';
import type { Express } from 'express';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class FilesRepository {
  async uploadImage(file: Express.Multer.File): Promise<string> {
    const result = await new Promise<any>((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'products' },
        (error, uploadResult) => {
          if (error) return reject(error);
          resolve(uploadResult);
        },
      ).end(file.buffer);
    });

    return result.secure_url;
  }
}
