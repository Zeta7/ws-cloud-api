import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { MessagesGateway } from '../gateways/messages.gateway';
import { Message, MessageDocument } from './schemas/message.schema';

@Injectable()
export class MessagesService {
  constructor(
    @InjectModel(Message.name) private messageModel: Model<MessageDocument>,
    private gatewayMessage: MessagesGateway,
  ) { }

  async createIncoming(payload: Partial<Message>) {
    const doc = await this.messageModel.create({
      from: payload.from,
      to: payload.to,
      body: payload.body,
      direction: 'in',
      status: 'delivered',
      providerId: payload.providerId,
    });
    
    const data = doc.toJSON();
    this.gatewayMessage.emitMessageCreated(data);
    return data;
  }

  async sendOutgoing(from: string, to: string, body: string) {
    const doc = await this.messageModel.create({
      from,
      to,
      body,
      direction: 'out',
      status: 'pending',
    });

    doc.providerId = `mock-${Date.now()}`;
    doc.status = 'sent';
    await doc.save();
    
    const data = doc.toJSON();
    this.gatewayMessage.emitMessageCreated(data);
    return data;
  }

  async findById(id: string) {
    return this.messageModel.findById(id).lean();
  }
}
