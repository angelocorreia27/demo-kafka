import { Inject, Injectable } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { Producer } from '@nestjs/microservices/external/kafka.interface';

@Injectable()
export class AppService {
  private kafkaProducer: Producer;

  constructor(
    @Inject('KAFKA_SERVICE') private clientKafka: ClientKafka,
  ) {}

  async onModuleInit() {
    this.kafkaProducer = await this.clientKafka.connect();
  }

  getHello(): string {
    return 'Hello World!';
  }

  async sendMessage(message: string) {
    await this.kafkaProducer.send({
      topic: 'medium.rocks',
      messages: [{ value: message }],
    });
  }

  async sendInAppNotification(userId: string, message: string) {
    await this.kafkaProducer.send({
      topic: 'in_app_notifications',
      messages: [{ value: JSON.stringify({ userId, message, timestamp: new Date().toISOString() }) }],
    });
  }
}