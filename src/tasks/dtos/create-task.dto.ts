import { IsNotEmpty, IsOptional, IsString, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({
    description: 'The title of the task',
    example: 'Complete NestJS assignment',
  })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiPropertyOptional({
    description: 'Optional description of the task',
    example: 'Make sure to add Swagger decorators for better API docs',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'Optional due date for the task',
    example: '2025-09-30T23:59:59.000Z',
  })
  @IsOptional()
  @IsDateString()
  dueDate?: string;
}
