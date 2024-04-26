import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';

export type MediaDocument = HydratedDocument<Media>;

@Schema({ timestamps: true })
export class Media {
  @Prop()
  id: number;

  @Prop()
  original: string;

  @Prop()
  thumbnail: string;
}

export const MediaSchema = SchemaFactory.createForClass(Media);
