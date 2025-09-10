import { Server } from 'socket.io';
import { Injectable } from '@nestjs/common';
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';

@WebSocketGateway({ cors: true })
@Injectable()
export class MessagesGateway {
  @WebSocketServer()
  server!: Server;

  emitMessageCreated(message: any) {
    this.server.emit('message.created', message);
  }
}
