import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateSnippetDto } from './dto/create-snippet.dto';
import { UpdateSnippetDto } from './dto/update-snippet.dto';

@Injectable()
export class SnippetsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.snippet.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const snippet = await this.prisma.snippet.findUnique({ where: { id } });
    if (!snippet) {
      throw new NotFoundException(`Snippet dengan id "${id}" tidak ditemukan.`);
    }
    return snippet;
  }

  create(data: CreateSnippetDto) {
    return this.prisma.snippet.create({ data });
  }

  async update(id: string, data: UpdateSnippetDto) {
    await this.findOne(id);
    return this.prisma.snippet.update({ where: { id }, data });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.snippet.delete({ where: { id } });
  }
}
