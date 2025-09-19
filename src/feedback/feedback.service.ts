import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class FeedbackService {
  constructor(private prisma: PrismaClient) {}

  async create(data: { feedback: string; name: string; country_name: string; contact_number: string; email: string }) {
    return await this.prisma.feedback.create({
      data: {
        feedback: data.feedback,
        name: data.name,
        country_name: data.country_name,
        contact_number: data.contact_number,
        email: data.email,
        is_active: true,
      },
    });
  }

  async findAll() {
    return await this.prisma.feedback.findMany();
  }
}
