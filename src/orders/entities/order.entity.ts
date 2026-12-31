import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  OneToOne,
} from 'typeorm';

import { User } from '../../users/entities/user.entity.js';
import { Payment } from '../../payments/entities/payment.entity.js';
import { Recharge } from '../../recharges/entities/recharge.entity.js';
import { BillingDetail } from '../../billing-details/entities/billing-detail.entity.js';
export enum OrderType {
  RECHARGE = 'RECHARGE',
  PACKAGE = 'PACKAGE',
}

export enum OrderStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED',
  FAILED = 'FAILED',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.orders)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({
    type: 'enum',
    enum: OrderType,
  })
  type: OrderType;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  amount: string;

  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @OneToMany(() => Payment, (payment) => payment.order)
  payments: Payment[];

  @OneToOne(() => Recharge, (recharge) => recharge.order)
  recharge?: Recharge;
  @OneToOne(() => BillingDetail, (billingDetail) => billingDetail.order)
  billingDetails?: BillingDetail;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
