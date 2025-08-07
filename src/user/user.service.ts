import { Injectable } from '@nestjs/common'
import { CreateUserInput } from './dto/create-user.input'
import { UpdateUserInput } from './dto/update-user.input'
import { PrismaService } from 'src/common/prisma.service'
import { UserOutput } from './dto/user.output'

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserInput: CreateUserInput) {
    return (await this.prisma.user.create({
      data: createUserInput,
    })) as UserOutput
  }

  async findAll() {
    return (await this.prisma.user.findMany()) as UserOutput[]
  }

  async findOne(id: number) {
    return (await this.prisma.user.findUnique({ where: { id } })) as UserOutput
  }

  async update(id: number, updateUserInput: UpdateUserInput) {
    return (await this.prisma.user.update({
      where: { id },
      data: updateUserInput,
    })) as UserOutput
  }

  async remove(id: number) {
    return (await this.prisma.user.delete({ where: { id } })) as UserOutput
  }
}
