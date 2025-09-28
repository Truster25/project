import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Name of the product' })  
  name: string;

  @IsNumber()
  @ApiProperty({ description: 'Name of the product' })  
  price: number;

  @IsString()
  @ApiProperty({ description: 'Name of the product' })  
  description?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Name of the product' })  
  categoryId: string;
}
