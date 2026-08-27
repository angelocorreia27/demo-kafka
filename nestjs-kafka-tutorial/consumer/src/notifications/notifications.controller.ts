import { Controller, Get, Query } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { InAppNotificationDto } from './dto/in-app-notification.dto';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get('in-app')
  getInAppNotifications(@Query('userId') userId?: string): InAppNotificationDto[] {
    return this.notificationsService.getInAppNotifications(userId);
  }
}