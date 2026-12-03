
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.genre.findMany({
      include: {
        _count: { select: { books: true } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async create(dto: CreateGenreDto) {
    const existing = await this.prisma.genre.findUnique({
      where: { name: dto.name },
    });

    if (existing) {
      throw new ConflictException('Genre already exists');
    }

    return this.prisma.genre.create({ data: dto });
  }

  async findOne(id: string) {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      include: {
        _count: { select: { books: true } },
      },
    });

    if (!genre) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }

    return genre;
  }

  async update(id: string, dto: UpdateGenreDto) {
    await this.findOne(id);

    if (dto.name) {
      const existing = await this.prisma.genre.findUnique({
        where: { name: dto.name },
      });

      if (existing && existing.id !== id) {
        throw new ConflictException('Genre name already exists');
      }
    }

    return this.prisma.genre.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    const genre = await this.findOne(id);

    if (genre._count.books > 0) {
      throw new ConflictException(
        'Cannot delete a genre that still has books. Move or delete its books first.',
      );
    }

    return this.prisma.genre.delete({ where: { id } });
  }
}
