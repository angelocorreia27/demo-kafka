import { Injectable, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { InAppNotificationDto } from './dto/in-app-notification.dto';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private readonly inAppNotifications: InAppNotificationDto[] = [];

  @EventPattern('in_app_notifications')
  async handleInAppNotification(@Payload() data: any) {
    try {
      const notification: InAppNotificationDto = JSON.parse(data.value);
      this.inAppNotifications.push(notification);
      this.logger.log(`Received in-app notification for user ${notification.userId}: ${notification.message}`);
    } catch (error) {
      this.logger.error('Failed to parse in-app notification message', error.stack);
    }
  }

  getInAppNotifications(userId?: string): InAppNotificationDto[] {
    if (userId) {
      return this.inAppNotifications.filter(n => n.userId === userId);
    }
    return [...this.inAppNotifications];
  }
}