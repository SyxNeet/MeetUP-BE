"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlashCardsModule = void 0;
const common_1 = require("@nestjs/common");
const flash_cards_service_1 = require("./flash-cards.service");
const flash_cards_controller_1 = require("./flash-cards.controller");
const mongoose_1 = require("@nestjs/mongoose");
const flash_card_entity_1 = require("./entities/flash-card.entity");
const flash_cards_repository_1 = require("../shared/repositories/flash-cards.repository");
let FlashCardsModule = class FlashCardsModule {
};
exports.FlashCardsModule = FlashCardsModule;
exports.FlashCardsModule = FlashCardsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: flash_card_entity_1.FlashCard.name, schema: flash_card_entity_1.FlashCardSchema },
            ]),
        ],
        controllers: [flash_cards_controller_1.FlashCardsController],
        providers: [
            flash_cards_service_1.FlashCardsService,
            {
                provide: 'FlashCardsRepositoryInterface',
                useClass: flash_cards_repository_1.FlashCardsRepository,
            },
        ],
    })
], FlashCardsModule);
//# sourceMappingURL=flash-cards.module.js.map