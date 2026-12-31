import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Order } from '../../orders/entities/order.entity.js';

export enum DocumentType {
  CI = 'CI',
  CE = 'CE',
  OD = 'OD',
  PASSPORT = 'PASSPORT',
  LICENSE = 'LICENSE',
  NIT = 'NIT',
}

@Entity('billing_details')
export class BillingDetail {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Order, (order) => order.billingDetails, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column({
    name: 'full_name',
    type: 'varchar',
    length: 150,
  })
  fullName: string;

  @Column({
    name: 'document_type',
    type: 'enum',
    enum: DocumentType,
  })
  documentType: DocumentType;

  @Column({
    name: 'document_number',
    type: 'varchar',
    length: 30,
  })
  documentNumber: string;

  @Column({
    type: 'varchar',
    length: 10,
    nullable: true,
  })
  complement: string | null;

  @Column({
    type: 'varchar',
    length: 150,
  })
  email: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
