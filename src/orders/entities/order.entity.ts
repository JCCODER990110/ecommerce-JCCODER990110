import {
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  OneToMany,
  ManyToOne,
  Column,
} from 'typeorm';

import { User } from '../../users/users.entity';
import { OrderDetail } from './order-detail.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(
    () => User,
    (user) => user.orders,
    { nullable: false },
  )
  user: User;

  @OneToMany(
    () => OrderDetail,
    (orderDetail) => orderDetail.order,
    { cascade: true },
  )
  orderDetails: OrderDetail[];

  // ✅ PROPIEDAD FALTANTE (OBLIGATORIA)
  @Column('decimal', { precision: 10, scale: 2 })
  total: number;
}
