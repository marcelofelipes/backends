import { PartialType } from '@nestjs/mapped-types';
import { CreateCasbinDto } from './create-casbin.dto';

export class UpdateCasbinDto extends PartialType(CreateCasbinDto) {
  id: number;
}
