import { FlashCardDocument } from '@modules/flash-cards/entities/flash-card.entity';
import { FlashCardsRepositoryInterface } from '@modules/flash-cards/interfaces/flash-cards.interface';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
export declare class FlashCardsRepository extends BaseRepositoryAbstract<FlashCardDocument> implements FlashCardsRepositoryInterface {
    private readonly flash_card_model;
    constructor(flash_card_model: Model<FlashCardDocument>);
}
