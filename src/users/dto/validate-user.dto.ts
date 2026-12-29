import { IsString, Matches } from 'class-validator';

export class ValidateUserDto {

  @IsString()
  @Matches(/^\+?[0-9]{8,15}$/, {
    message: 'El número de celular no tiene un formato válido',
  })
  phone: string;
}