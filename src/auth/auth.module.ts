import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaClient } from '@prisma/client';

@Module({
  providers: [
    AuthService,
    {
      provide: PrismaClient,
      useValue: new PrismaClient(),
    },
  ],
  controllers: [AuthController],
})
export class AuthModule {}
