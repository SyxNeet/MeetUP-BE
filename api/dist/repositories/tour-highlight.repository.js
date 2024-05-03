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
exports.TourHighlightRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_abstract_repository_1 = require("./base.abstract.repository");
const tour_highlight_entity_1 = require("../modules/tour-higlights/entities/tour.highlight.entity");
let TourHighlightRepository = class TourHighlightRepository extends base_abstract_repository_1.BaseRepositoryAbstract {
    constructor(tour_schedule_model) {
        super(tour_schedule_model);
        this.tour_schedule_model = tour_schedule_model;
    }
};
exports.TourHighlightRepository = TourHighlightRepository;
exports.TourHighlightRepository = TourHighlightRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(tour_highlight_entity_1.TourHighlight.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], TourHighlightRepository);
//# sourceMappingURL=tour-highlight.repository.js.map