import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Product } from './products.entity';

@Injectable()
export class ProductsRepository {
  private repository: Repository<Product>;

  constructor(private readonly dataSource: DataSource) {
    this.repository = this.dataSource.getRepository(Product);
  }

  /* =======================
     CRUD METHODS
     ======================= */

  async findPaginated(
    page: number,
    limit: number,
  ): Promise<[Product[], number]> {
    return this.repository.findAndCount({
      relations: ['category'],
      skip: (page - 1) * limit,
      take: limit,
      order: {
        name: 'ASC',
      },
    });
  }

  async findById(id: string): Promise<Product | null> {
    return this.repository.findOne({
      where: { id },
      relations: ['category'],
    });
  }

  async findByName(name: string): Promise<Product | null> {
    return this.repository.findOne({
      where: { name },
      relations: ['category'],
    });
  }

  async create(data: Partial<Product>): Promise<Product> {
    const product = this.repository.create(data);
    return this.repository.save(product);
  }

  async update(
    id: string,
    data: Partial<Product>,
  ): Promise<Product | null> {
    const product = await this.findById(id);
    if (!product) return null;

    Object.assign(product, data);
    return this.repository.save(product);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.delete(id);
    return result.affected === 1;
  }

  async count(): Promise<number> {
    return this.repository.count();
  }

  /* =======================
     SEEDER SUPPORT
     ======================= */

  async createMany(
    products: Partial<Product>[],
  ): Promise<Product[]> {
    const entities = this.repository.create(products);
    return this.repository.save(entities);
  }
}
