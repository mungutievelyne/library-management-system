import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  private readonly fineRatePerDay = 50;

  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found.');
    }

    if (book.availableCopies < 1) {
      throw new BadRequestException(
        'This book is currently unavailable.',
      );
    }

    const existingRequest = await this.prisma.borrowRequest.findFirst({
      where: {
        userId,
        bookId: dto.bookId,
        status: {
          in: [
            BorrowStatus.PENDING,
            BorrowStatus.APPROVED,
            BorrowStatus.BORROWED,
          ],
        },
      },
    });

    if (existingRequest) {
      throw new BadRequestException(
        'You already have an active request for this book.',
      );
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        status: BorrowStatus.PENDING,
      },
      include: { book: true },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        book: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(id: string, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found.');
    }

    const data: {
      status: BorrowStatus;
      dueDate?: Date;
      returnDate?: Date;
      fineAmount?: number;
    } = {
      status: dto.status,
    };

    if (dto.dueDate) {
      data.dueDate = new Date(dto.dueDate);
    }

    if (dto.status === BorrowStatus.BORROWED && !data.dueDate) {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);
      data.dueDate = dueDate;
    }

    if (dto.status === BorrowStatus.RETURNED) {
      if (!request.dueDate && !data.dueDate) {
        throw new BadRequestException(
          'A due date must be set before returning this book.',
        );
      }

      const returnDate = new Date();
      const dueDate = data.dueDate ?? request.dueDate!;

      data.returnDate = returnDate;
      data.fineAmount = calculateFine(
        dueDate,
        returnDate,
        this.fineRatePerDay,
      );
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data,
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        book: true,
      },
    });
  }
}