import { Controller, Post, Body, Get } from '@nestjs/common';
import { FeedbackService } from './feedback.service';
import { validateFeedback } from '../middleware/feedback.validation';

@Controller('feedback')
export class FeedbackController {
  constructor(private readonly feedbackService: FeedbackService) {}

  @Post()
  async createFeedback(@Body() body: { feedback: string; name: string; country_name: string; contact_number: string; email: string }) {
    try {
      validateFeedback(body);
    } catch (err) {
      return { message: 'Validation error', error: err.message };
    }
    const result = await this.feedbackService.create(body);
    return { message: 'Feedback submitted successfully', feedback: result };
  }

  @Get()
  async getAllFeedback() {
    const feedbacks = await this.feedbackService.findAll();
    return { message: 'Feedback retrieved successfully', feedbacks };
  }
}
