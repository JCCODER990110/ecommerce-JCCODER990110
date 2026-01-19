import { Module } from '@nestjs/common';
import { FilesController } from './files.controller';
import { FilesService } from './files.service';
import { FilesRepository } from './files.repository';
import { cloudinaryProvider } from '../../config/cloudinary.config';
import { ProductsRepository } from 'src/products/products.repository';

@Module({
  controllers: [FilesController],
  providers: [FilesService, FilesRepository, cloudinaryProvider, ProductsRepository],
})
export class FilesModule {}
