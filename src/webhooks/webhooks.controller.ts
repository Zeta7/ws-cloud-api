import { MessagesService } from '../messages/messages.service';
import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { WebhookMessageDto } from '../messages/dto/webhook-message.dto';

@Controller('webhooks/meta')
export class WebhooksController {
  constructor(private messagesService: MessagesService) { }

  @Post('messages')
  @HttpCode(200)
  async receive(@Body() dto: WebhookMessageDto) {
    const msg = await this.messagesService.createIncoming({
      from: dto.from,
      to: dto.to,
      body: dto.body,
      providerId: dto.providerId,
    });
    return { success: true, data: msg };
  }
}
