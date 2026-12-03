
import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GenresModule } from './genres/genres.module';
import { BooksModule } from './books/books.module';
import { AuthModule } from './auth/auth.module';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    GenresModule,
    BooksModule,
    BorrowRequestsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
