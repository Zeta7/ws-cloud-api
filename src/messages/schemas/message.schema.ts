import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export type MessageDocument = Message & Document;

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class Message {
  id!: string;

  @Prop({ required: true })
  from!: string;

  @Prop({ required: true })
  to!: string;

  @Prop({ required: true })
  body!: string;

  @Prop({ required: true, enum: ['in', 'out'] })
  direction!: 'in' | 'out';

  @Prop({ required: true, enum: ['pending', 'sent', 'delivered', 'failed'], default: 'pending' })
  status!: 'pending' | 'sent' | 'failed' | 'delivered';

  @Prop()
  providerId?: string;

  @Prop()
  createdAt!: Date;
}

export const MessageSchema = SchemaFactory.createForClass(Message);

MessageSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret._id?.toString();
    return ret;
  },
});
