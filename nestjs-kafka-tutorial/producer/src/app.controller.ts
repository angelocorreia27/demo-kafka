import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('send-message')
  async sendMessage(@Body('message') message: string) {
    await this.appService.sendMessage(message);
    return { status: 'Message sent to medium.rocks topic' };
  }

  @Post('send-in-app-notification')
  async sendInAppNotification(
    @Body('userId') userId: string,
    @Body('message') message: string,
  ) {
    await this.appService.sendInAppNotification(userId, message);
    return { status: 'In-app notification sent' };
  }
}