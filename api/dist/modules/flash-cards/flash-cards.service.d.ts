import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { FlashCard } from './entities/flash-card.entity';
import { FlashCardsRepositoryInterface } from './interfaces/flash-cards.interface';
export declare class FlashCardsService extends BaseServiceAbstract<FlashCard> {
    private readonly flash_cards_repository;
    constructor(flash_cards_repository: FlashCardsRepositoryInterface);
}
