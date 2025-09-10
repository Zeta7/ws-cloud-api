import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { SendMessageDto } from './dto/send-message.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('messages')
export class MessagesController {
  constructor(private messagesService: MessagesService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('send')
  async send(@Body() dto: SendMessageDto, @Request() req: any) {
    const from = req.user?.username;
    const sent = await this.messagesService.sendOutgoing(from, dto.to, dto.body);
    return { success: true, data: sent };
  }
}
