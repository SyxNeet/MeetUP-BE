import { User } from '@modules/users/entities/user.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import mongoose, { HydratedDocument } from 'mongoose';

export type LangDocument = HydratedDocument<Lang>;

@Schema({ timestamps: true })
export class Lang {
  @Prop()
  slug: string;
  
  @Prop()
  name: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name,
  })
  author: User;
}

export const LangSchema = SchemaFactory.createForClass(Lang);
