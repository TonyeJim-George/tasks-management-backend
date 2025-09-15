import { 
  Injectable, 
  NotFoundException, 
  InternalServerErrorException 
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTaskDto } from '../dtos/create-task.dto';
import { UpdateTaskDto } from '../dtos/update-task.dto';
import { UsersService } from '../../users/providers/users.service';
import { Task } from '../entities/tasks.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly tasksRepository: Repository<Task>,
    private readonly usersService: UsersService,
  ) {}

  async create(dto: CreateTaskDto, userId: string) {
    try {
      const user = await this.usersService.findOne(userId);

      const task = this.tasksRepository.create({
        ...dto,
        assignedTo: user,
      });

      return await this.tasksRepository.save(task);
    } catch (error) {
      throw new InternalServerErrorException('Failed to create task');
    }
  }

  async findAll() {
    try {
      return await this.tasksRepository.find();
    } catch {
      throw new InternalServerErrorException('Failed to fetch tasks');
    }
  }

  async findOne(id: string) {
    try {
      const task = await this.tasksRepository.findOne({ where: { id } });
      if (!task) {
        throw new NotFoundException(`Task with ID ${id} not found`);
      }
      return task;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to fetch task');
    }
  }

  async update(id: string, dto: UpdateTaskDto) {
    try {
      const task = await this.findOne(id);

      Object.assign(task, dto);

      return await this.tasksRepository.save(task);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to update task');
    }
  }

  async remove(id: string) {
    try {
      const task = await this.findOne(id);
      return await this.tasksRepository.remove(task);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to delete task');
    }
  }

  async assignTask(taskId: string, userId: string) {
    try {
      const task = await this.findOne(taskId);
      const user = await this.usersService.findOne(userId);

      task.assignedTo = user;

      return await this.tasksRepository.save(task);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to assign task');
    }
  }
}
