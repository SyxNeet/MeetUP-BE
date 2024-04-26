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
exports.CollectionRepository = void 0;
const collection_entity_1 = require("../modules/collections/entities/collection.entity");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_abstract_repository_1 = require("./base.abstract.repository");
let CollectionRepository = class CollectionRepository extends base_abstract_repository_1.BaseRepositoryAbstract {
    constructor(collection_model) {
        super(collection_model);
        this.collection_model = collection_model;
    }
};
exports.CollectionRepository = CollectionRepository;
exports.CollectionRepository = CollectionRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(collection_entity_1.Collection.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], CollectionRepository);
//# sourceMappingURL=collection.repository.js.map