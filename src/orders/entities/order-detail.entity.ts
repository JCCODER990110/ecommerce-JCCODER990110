import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
} from 'typeorm';
import { Order } from './order.entity';
import { Product } from '../../products/products.entity';

@Entity('order_details')
export class OrderDetail {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('int')
  quantity: number;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @ManyToOne(
    () => Product,
    (product) => product.orderDetails,
    { eager: true },
  )
  product: Product;

  @ManyToOne(
    () => Order,
    (order) => order.orderDetails,
    { onDelete: 'CASCADE' },
  )
  order: Order;
}
