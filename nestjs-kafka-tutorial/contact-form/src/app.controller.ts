import { Controller, Post, Body, Inject, Logger } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

interface ContactFormSubmission {
  name: string;
  email: string;
  message: string;
}

@Controller()
export class AppController {
  private readonly logger = new Logger(AppController.name);

  constructor(
    @Inject('KAFKA_SERVICE') private readonly clientKafka: ClientKafka,
  ) {}

  async onModuleInit() {
    // Connect to Kafka broker
    await this.clientKafka.connect();
    this.logger.log('Connected to Kafka broker');
  }

  async onModuleDestroy() {
    await this.clientKafka.close();
    this.logger.log('Disconnected from Kafka broker');
  }

  @Post('submit')
  async submitContactForm(@Body() submission: ContactFormSubmission) {
    this.logger.log('Received contact form submission:', submission);

    try {
      await this.clientKafka
        .emit('contact-submissions', {
          key: submission.email, // Use email as key for partitioning
          value: JSON.stringify(submission),
          headers: {
            'x-timestamp': Date.now().toString(),
            'x-source': 'contact-form-service',
          },
        })
        .toPromise(); // Convert Observable to Promise to await completion
      this.logger.log('Contact form submission sent to Kafka topic "contact-submissions"');
      return { success: true, message: 'Form submitted successfully!' };
    } catch (error) {
      this.logger.error('Failed to send message to Kafka:', error.message);
      return { success: false, message: 'Failed to submit form.' };
    }
  }
}