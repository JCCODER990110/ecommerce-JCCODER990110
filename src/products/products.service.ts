import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { CategoriesRepository } from '../categories/categories.repository';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PRODUCTS_SEED } from './data/products.data';
import { Product } from './products.entity';

@Injectable()
export class ProductsService {
  constructor(
    private readonly productsRepository: ProductsRepository,
    private readonly categoriesRepository: CategoriesRepository,
  ) {}

  /* =======================
     CRUD REAL (TypeORM)
     ======================= */

  async findAll(page = 1, limit = 10) {
    const [data, total] =
      await this.productsRepository.findPaginated(page, limit);

    return {
      data,
      page,
      limit,
      total,
    };
  }

  async findById(id: string) {
    const product = await this.productsRepository.findById(id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async create(createProductDto: CreateProductDto) {
    const category = await this.categoriesRepository.findByName(
      createProductDto.categoryName,
    );

    if (!category) {
      throw new BadRequestException('Category not found');
    }

    return this.productsRepository.create({
      ...createProductDto,
      category,
    });
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    const product = await this.productsRepository.findById(id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (updateProductDto.categoryName) {
      const category = await this.categoriesRepository.findByName(
        updateProductDto.categoryName,
      );

      if (!category) {
        throw new BadRequestException('Category not found');
      }

      product.category = category;
    }

    return this.productsRepository.update(id, {
      ...updateProductDto,
      category: product.category,
    });
  }


  async delete(id: string) {
    const deleted = await this.productsRepository.delete(id);

    if (!deleted) {
      throw new NotFoundException('Product not found');
    }

    return { message: 'Product deleted successfully' };
  }

  /* =======================
     SEEDER (FSM5BEL5 – A03)
     ======================= */

  async seedProducts(): Promise<{
    inserted: number;
    skipped: number;
    total: number;
  }> {
    const toInsert: Partial<Product>[] = [];
    let skipped = 0;

    for (const seed of PRODUCTS_SEED) {
      const exists = await this.productsRepository.findByName(seed.name);
      if (exists) {
        skipped++;
        continue;
      }

      const category = await this.categoriesRepository.findByName(
        seed.categoryName,
      );

      if (!category) {
        throw new BadRequestException(
          `Category "${seed.categoryName}" does not exist. Run /categories/seeder first.`,
        );
      }

      toInsert.push({
        name: seed.name,
        description: seed.description,
        price: seed.price,
        stock: seed.stock,
        imgUrl: seed.imgUrl,
        category,
      });
    }

    if (toInsert.length > 0) {
      await this.productsRepository.createMany(toInsert);
    }

    return {
      inserted: toInsert.length,
      skipped,
      total: PRODUCTS_SEED.length,
    };
  }
}
