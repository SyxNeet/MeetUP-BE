"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseTokenRepository = void 0;
const firebase_token_entity_1 = require("../../../../shared/entities/firebase-token.entity");
const base_abstract_repository_1 = require("../../../../shared/repositories/base.abstract.repository");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let FirebaseTokenRepository = class FirebaseTokenRepository extends base_abstract_repository_1.BaseRepositoryAbstract {
    constructor(main_model) {
        super(main_model);
        this.main_model = main_model;
    }
};
exports.FirebaseTokenRepository = FirebaseTokenRepository;
exports.FirebaseTokenRepository = FirebaseTokenRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(firebase_token_entity_1.FirebaseToken.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], FirebaseTokenRepository);
//# sourceMappingURL=firebase-token.repository.js.map