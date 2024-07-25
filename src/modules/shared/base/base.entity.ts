import { Prop } from '@nestjs/mongoose';
import { Expose, Transform } from 'class-transformer';
import { ObjectId } from 'mongoose';
import { IdMongodb } from '../types/common.type';

export class BaseEntity {
	_id?: IdMongodb;

	@Expose()
	@Transform((value) => value.obj?._id?.toString(), { toClassOnly: true })
	id?: string;

	@Prop({ default: null })
	deleted_at?: Date;

	@Prop({ default: null })
	created_at: Date;

	@Prop({ default: null })
	updated_at: Date;
}
