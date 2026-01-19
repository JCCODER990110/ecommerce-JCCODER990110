import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Order } from './entities/order.entity';

@Injectable()
export class OrdersRepository {
  private readonly orderRepository: Repository<Order>;

  constructor(private readonly dataSource: DataSource) {
    this.orderRepository = this.dataSource.getRepository(Order);
  }

  async addOrder(order: Order): Promise<Order> {
    return this.orderRepository.save(order);
  }

  async getOrder(orderId: string): Promise<Order | null> {
    return this.orderRepository.findOne({
      where: { id: orderId },
      relations: {
        orderDetails: true,
      },
    });
  }
}
