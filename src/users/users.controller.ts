import { Body, Controller, Post } from '@nestjs/common';

import { UsersService } from './users.service.js';
import { ValidateUserDto } from './dto/validate-user.dto.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('validate')
  validateUser(@Body() dto: ValidateUserDto) {
    return this.usersService.validateUser(dto.phone);
  }
}
