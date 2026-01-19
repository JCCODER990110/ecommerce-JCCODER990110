import {
  Controller,
  Post,
  Param,
  UploadedFile,
  UseInterceptors,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Express } from 'express';

import { FilesService } from './files.service';
import { ImageValidationPipe } from './pipes/image-validation.pipe';

@Controller('files')
export class FilesController {
  constructor(
    private readonly filesService: FilesService,
  ) {}

  @Post('uploadImage/:id')
  @UseInterceptors(FileInterceptor('file'))
  uploadImage(
    @Param('id', ParseUUIDPipe) productId: string,
    @UploadedFile(ImageValidationPipe) file: Express.Multer.File,
  ) {
    return this.filesService.uploadProductImage(productId, file);
  }
}
