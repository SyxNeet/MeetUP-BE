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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourHighlightSchemaFactory = exports.TourHighlightSchema = exports.TourHighlight = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_entity_1 = require("../../users/entities/user.entity");
const base_entity_1 = require("../../shared/base/base.entity");
let TourHighlight = class TourHighlight extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, lang: { required: true, type: () => [require("../../shared/entities/lang.entity").Lang] }, tourId: { required: true, type: () => Object } };
    }
};
exports.TourHighlight = TourHighlight;
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TourHighlight.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: user_entity_1.User.name,
            }
        ]
    }),
    __metadata("design:type", Array)
], TourHighlight.prototype, "lang", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: 'Tour',
    }),
    __metadata("design:type", Object)
], TourHighlight.prototype, "tourId", void 0);
exports.TourHighlight = TourHighlight = __decorate([
    (0, mongoose_1.Schema)({
        timestamps: {
            createdAt: 'created_at',
            updatedAt: 'updated_at',
        },
        toJSON: {
            getters: true,
            virtuals: true,
        },
    })
], TourHighlight);
exports.TourHighlightSchema = mongoose_1.SchemaFactory.createForClass(TourHighlight);
exports.TourHighlightSchema.index({ tourId: -1, lang: -1 });
const TourHighlightSchemaFactory = () => {
    const tour_schema = exports.TourHighlightSchema;
    tour_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return tour_schema;
};
exports.TourHighlightSchemaFactory = TourHighlightSchemaFactory;
//# sourceMappingURL=tour.highlight.entity.js.map