/// <reference types="multer" />
import { FlashCardsService } from './flash-cards.service';
import { CreateFlashCardDto } from './dto/create-flash-card.dto';
import { UpdateFlashCardDto } from './dto/update-flash-card.dto';
import { RequestWithUser } from '@modules/shared/types/requests.type';
export declare class FlashCardsController {
    private readonly flash_cards_service;
    constructor(flash_cards_service: FlashCardsService);
    create(request: RequestWithUser, image: Express.Multer.File, create_flash_card_dto: CreateFlashCardDto): Promise<import("./entities/flash-card.entity").FlashCard>;
    findAll(): Promise<import("../shared/types/common.type").FindAllResponse<import("./entities/flash-card.entity").FlashCard>>;
    findOne(id: string): Promise<import("./entities/flash-card.entity").FlashCard>;
    update(id: string, update_flash_card_dto: UpdateFlashCardDto): Promise<import("./entities/flash-card.entity").FlashCard>;
    remove(id: string): Promise<boolean>;
}
