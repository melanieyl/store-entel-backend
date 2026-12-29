import { Inject, Injectable } from '@nestjs/common';

import * as userRepositoryInterface from './interfaces/user-repository.interface.js';

@Injectable()
export class UsersService {

  constructor(
    @Inject(userRepositoryInterface.USER_REPOSITORY)
    private readonly userRepository: userRepositoryInterface.IUserRepository ,
  ) {}

  async validateUser(phone: string) {

    const user = await this.userRepository.findByPhone(phone);

    if (!user || !user.isActive) {
      return {
        valid: false,
        message: 'Usuario no válido',
      };
    }

    return {
      valid: true,
      message: 'Usuario válido',
    };
  }
}