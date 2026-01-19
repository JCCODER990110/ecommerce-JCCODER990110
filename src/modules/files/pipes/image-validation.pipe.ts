import {
  Injectable,
  PipeTransform,
  BadRequestException,
} from '@nestjs/common';

import { Express } from 'express';

@Injectable()
export class ImageValidationPipe implements PipeTransform {
  transform(file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Archivo requerido');
    }

    const MAX_SIZE = 200 * 1024; // 200kb

    if (file.size > MAX_SIZE) {
      throw new BadRequestException(
        'El archivo supera el tamaño máximo permitido (200kb)',
      );
    }

    if (!file.mimetype.startsWith('image/')) {
      throw new BadRequestException(
        'Tipo de archivo no permitido. Solo imágenes',
      );
    }

    return file;
  }
}
