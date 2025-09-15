import { IsDateString, IsNotEmpty, IsString } from 'class-validator';
import { User } from 'src/users/entities/users.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Task {
  @ApiProperty({
    description: 'Unique identifier for the task',
    example: '7f5b2c12-4f63-4b55-8a02-13c85e24e890',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'The title of the task',
    example: 'Finish NestJS project',
  })
  @Column()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'Optional description of the task',
    example: 'Complete the service layer and add Swagger documentation',
    required: false,
  })
  @Column({ nullable: true })
  @IsString()
  description: string;

  @ApiProperty({
    description: 'Indicates whether the task is completed',
    example: false,
    default: false,
  })
  @Column({ default: false })
  completed: boolean;

  @ApiProperty({
    description: 'The due date of the task',
    example: '2025-09-30T23:59:59.000Z',
    required: false,
  })
  @Column({ type: 'timestamp', nullable: true })
  @IsDateString()
  dueDate: Date;

  @ApiProperty({
    description: 'The user assigned to this task',
    type: () => User,
  })
  @ManyToOne(() => User, (user) => user.tasks, { eager: true })
  assignedTo: User;
}
