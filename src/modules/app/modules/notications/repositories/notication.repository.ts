import { Notication, NoticationDocument } from '@modules/shared/entities/notication.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { NoticationRepositoryInterface } from '../interfaces/notication.interface';

@Injectable()
export class NoticationRepository
	extends BaseRepositoryAbstract<NoticationDocument>
	implements NoticationRepositoryInterface {
	constructor(
		@InjectModel(Notication.name)
		private readonly main_model: Model<NoticationDocument>,
	) {
		super(main_model);
	}

}
