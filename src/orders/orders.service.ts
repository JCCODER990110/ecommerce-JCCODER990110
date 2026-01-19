import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './entities/order.entity';
import { OrderDetail } from './entities/order-detail.entity';
import { Product } from '../products/products.entity';

@Injectable()
export class OrdersService {
  constructor(
    private readonly dataSource: DataSource,
  ) {}

  async createOrder(
    userId: string,
    dto: CreateOrderDto,
  ): Promise<Order> {
    if (!dto.items.length) {
      throw new BadRequestException('Order must have at least one item');
    }

    const productIds = dto.items.map(i => i.productId);
    const uniqueIds = new Set(productIds);
    if (uniqueIds.size !== productIds.length) {
      throw new BadRequestException('Duplicated products in order');
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const productRepo = queryRunner.manager.getRepository(Product);

      const products = await productRepo.findByIds(productIds);
      if (products.length !== productIds.length) {
        throw new NotFoundException('One or more products not found');
      }

      let total = 0;
      const details: OrderDetail[] = [];

      for (const item of dto.items) {
        const product = products.find(p => p.id === item.productId)!;

        if (product.stock < item.quantity) {
          throw new BadRequestException(
            `Insufficient stock for product ${product.name}`,
          );
        }

        product.stock -= item.quantity;

        const detail = new OrderDetail();
        detail.product = product;
        detail.quantity = item.quantity;
        detail.price = product.price;

        total += Number(product.price) * item.quantity;
        details.push(detail);
      }

      const order = new Order();
      order.user = { id: userId } as any;
      order.orderDetails = details;
      order.total = total;

      await queryRunner.manager.save(products);
      const savedOrder = await queryRunner.manager.save(order);

      await queryRunner.commitTransaction();
      return savedOrder;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
