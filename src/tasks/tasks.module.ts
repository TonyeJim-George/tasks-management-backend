// src/tasks/tasks.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksService } from './providers/tasks.service';
import { TasksController } from './tasks.controller';
import { UsersModule } from '../users/users.module';
import { Task } from './entities/tasks.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Task]), UsersModule, AuthModule],
  providers: [TasksService],
  controllers: [TasksController],
})
export class TasksModule {}
