import { Injectable } from '@nestjs/common';
import { CategoriesRepository } from './categories.repository';
import { CATEGORIES_SEED } from './data/categories.data';
import { Category } from './categories.entity';

@Injectable()
export class CategoriesService {
  constructor(
    private readonly categoriesRepository: CategoriesRepository,
  ) {}

  async seedCategories(): Promise<{
    inserted: number;
    skipped: number;
    total: number;
  }> {
    const toInsert: Partial<Category>[] = [];
    let skipped = 0;

    for (const seed of CATEGORIES_SEED) {
      const exists = await this.categoriesRepository.findByName(seed.name);

      if (exists) {
        skipped++;
        continue;
      }

      toInsert.push({ name: seed.name });
    }

    if (toInsert.length > 0) {
      await this.categoriesRepository.createMany(toInsert);
    }

    return {
      inserted: toInsert.length,
      skipped,
      total: CATEGORIES_SEED.length,
    };
  }
}
