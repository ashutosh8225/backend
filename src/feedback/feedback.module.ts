import { Module } from '@nestjs/common';
import { FeedbackService } from './feedback.service';
import { FeedbackController } from './feedback.controller';
import { PrismaClient } from '@prisma/client';

@Module({
  providers: [FeedbackService, { provide: PrismaClient, useValue: new PrismaClient() }],
  controllers: [FeedbackController],
})
export class FeedbackModule {}
