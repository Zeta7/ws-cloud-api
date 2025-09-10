import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class WebhookMessageDto {
  @IsString() @IsNotEmpty()
  from!: string;

  @IsString() @IsNotEmpty()
  to!: string;

  @IsString() @IsNotEmpty()
  body!: string;

  @IsString() @IsOptional()
  providerId?: string;
}
