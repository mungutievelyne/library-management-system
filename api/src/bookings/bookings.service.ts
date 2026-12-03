import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingStatus } from '@prisma/client';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateBookingDto) {
    const date = new Date(dto.date);
    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);

    if (
      isNaN(date.getTime()) ||
      isNaN(startTime.getTime()) ||
      isNaN(endTime.getTime())
    ) {
      throw new BadRequestException('Invalid booking date or time.');
    }

    if (endTime <= startTime) {
      throw new BadRequestException(
        'End time must be later than start time.',
      );
    }

    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space) {
      throw new NotFoundException('Space not found.');
    }

    const day = new Date(date);
    day.setUTCHours(0, 0, 0, 0);

    const nextDay = new Date(day);
    nextDay.setUTCDate(nextDay.getUTCDate() + 1);

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: {
          gte: day,
          lt: nextDay,
        },
        status: {
          not: BookingStatus.CANCELLED,
        },
        startTime: {
          lt: endTime,
        },
        endTime: {
          gt: startTime,
        },
      },
    });

    if (conflict) {
      throw new ConflictException(
        'This space is already booked for the selected time.',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: day,
        startTime,
        endTime,
        status: BookingStatus.PENDING,
      },
      include: {
        space: true,
      },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        space: true,
      },
      orderBy: { date: 'asc' },
    });
  }
}