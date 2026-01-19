import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Category } from './categories.entity';

@Injectable()
export class CategoriesRepository {
  private repository: Repository<Category>;

  constructor(private readonly dataSource: DataSource) {
    this.repository = this.dataSource.getRepository(Category);
  }

  async findByName(name: string): Promise<Category | null> {
    return this.repository.findOne({ where: { name } });
  }

  async createMany(categories: Partial<Category>[]): Promise<Category[]> {
    const entities = this.repository.create(categories);
    return this.repository.save(entities);
  }

  async count(): Promise<number> {
    return this.repository.count();
  }
}
