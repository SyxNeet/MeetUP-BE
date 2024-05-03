import { BaseEntity } from '@modules/shared/base/base.entity';
import { User } from '@modules/users/entities/user.entity';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { IdMongodb } from '@modules/shared/types/common.type';

export type LangDocument = HydratedDocument<Lang>;

@Schema({ timestamps: true })
export class Lang  extends BaseEntity{
  @Prop()
  slug: string;
  
  @Prop()
  name: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: User.name,
  })
  author: IdMongodb;
}

export const LangSchema = SchemaFactory.createForClass(Lang);
