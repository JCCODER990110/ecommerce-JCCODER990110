import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  ManyToMany,
  OneToMany
} from 'typeorm';
import { Category } from '../categories/categories.entity';
import { OrderDetail } from '../orders/entities/order-detail.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  name: string;

  @Column('text')
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column('int')
  stock: number;

  @Column({
    default: 'https://example.com/default-product.png',
  })
  imgUrl: string;

  @ManyToOne(() => Category, (category) => category.products)
  category?: Category;

  @OneToMany(
    () => OrderDetail,
    (orderDetail) => orderDetail.product,
  )
  orderDetails: OrderDetail[];


}
