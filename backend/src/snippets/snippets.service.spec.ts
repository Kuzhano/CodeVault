import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../database/prisma.service';
import { CreateSnippetDto } from './dto/create-snippet.dto';
import { SnippetsService } from './snippets.service';

describe('SnippetsService', () => {
  let service: SnippetsService;
  const prisma = {
    snippet: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SnippetsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get(SnippetsService);
  });

  it('lists snippets newest first', async () => {
    prisma.snippet.findMany.mockResolvedValue([]);

    await expect(service.findAll()).resolves.toEqual([]);
    expect(prisma.snippet.findMany).toHaveBeenCalledWith({
      orderBy: { createdAt: 'desc' },
    });
  });

  it('creates a snippet through Prisma', async () => {
    const data: CreateSnippetDto = {
      judul: 'Batalkan commit',
      bahasa: 'Git',
      kode: 'git reset --soft HEAD~1',
      catatan: '',
    };
    const created = {
      id: 'snippet-1',
      judul: data.judul,
      bahasa: data.bahasa,
      kode: data.kode,
      catatan: data.catatan,
    };
    prisma.snippet.create.mockResolvedValue(created);

    await expect(service.create(data)).resolves.toEqual(created);
    expect(prisma.snippet.create).toHaveBeenCalledWith({ data });
  });

  it('finds one snippet by id', async () => {
    const snippet = {
      id: 'snippet-1',
      judul: 'Batalkan commit',
      bahasa: 'Git',
      kode: 'git reset --soft HEAD~1',
      catatan: '',
    };
    prisma.snippet.findUnique.mockResolvedValue(snippet);

    await expect(service.findOne('snippet-1')).resolves.toEqual(snippet);
    expect(prisma.snippet.findUnique).toHaveBeenCalledWith({
      where: { id: 'snippet-1' },
    });
  });

  it('updates a snippet through Prisma', async () => {
    prisma.snippet.findUnique.mockResolvedValue({ id: 'snippet-1' });
    const updated = { id: 'snippet-1', judul: 'Judul baru' };
    prisma.snippet.update.mockResolvedValue(updated);

    await expect(
      service.update('snippet-1', { judul: 'Judul baru' }),
    ).resolves.toEqual(updated);
    expect(prisma.snippet.update).toHaveBeenCalledWith({
      where: { id: 'snippet-1' },
      data: { judul: 'Judul baru' },
    });
  });

  it('deletes a snippet through Prisma', async () => {
    prisma.snippet.findUnique.mockResolvedValue({ id: 'snippet-1' });
    const deleted = { id: 'snippet-1' };
    prisma.snippet.delete.mockResolvedValue(deleted);

    await expect(service.remove('snippet-1')).resolves.toEqual(deleted);
    expect(prisma.snippet.delete).toHaveBeenCalledWith({
      where: { id: 'snippet-1' },
    });
  });

  it('throws NotFoundException for an unknown snippet', async () => {
    prisma.snippet.findUnique.mockResolvedValue(null);

    await expect(service.findOne('missing')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
