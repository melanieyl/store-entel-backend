import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '../entities/user.entity.js';
import { IUserRepository } from '../interfaces/user-repository.interface.js';

@Injectable()
export class UserRepository implements IUserRepository {

  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) {}

  async findByPhone(phone: string): Promise<User | null> {
    return this.repository.findOneBy({ phone });
  }
}