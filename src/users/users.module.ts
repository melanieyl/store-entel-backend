import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './entities/user.entity.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { UserRepository } from './repositories/user.repository.js';
import { USER_REPOSITORY } from './interfaces/user-repository.interface.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
  ],

  controllers: [
    UsersController,
  ],

  providers: [
    UsersService,
    UserRepository,
    {
      provide: USER_REPOSITORY,
      useExisting: UserRepository,
    },
  ],

  exports: [
    UsersService,
  ],
})
export class UsersModule {}