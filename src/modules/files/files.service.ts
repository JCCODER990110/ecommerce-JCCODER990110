import { Injectable, NotFoundException } from '@nestjs/common';
import type { Express } from 'express';
import { FilesRepository } from './files.repository';
import { ProductsRepository } from '../../products/products.repository';

@Injectable()
export class FilesService {
  constructor(
    private readonly filesRepository: FilesRepository,
    private readonly productsRepository: ProductsRepository,
  ) {}

  async uploadProductImage(
    productId: string,
    file: Express.Multer.File,
  ) {
    const imageUrl = await this.filesRepository.uploadImage(file);

    const updated = await this.productsRepository.update(productId, {
      imgUrl: imageUrl,
    });

    if (!updated) {
      throw new NotFoundException('Producto no encontrado');
    }

    return {
      message: 'Imagen subida correctamente',
      imgUrl: imageUrl,
    };
  }
}
