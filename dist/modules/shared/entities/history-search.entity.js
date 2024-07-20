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
exports.HistorySearchSchemaFactory = exports.HistorySearchSchema = exports.HistorySearch = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
const user_entity_1 = require("./user.entity");
let HistorySearch = class HistorySearch extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { searchText: { required: true, type: () => String }, userId: { required: true, type: () => Object } };
    }
};
exports.HistorySearch = HistorySearch;
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], HistorySearch.prototype, "searchText", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    __metadata("design:type", Object)
], HistorySearch.prototype, "userId", void 0);
exports.HistorySearch = HistorySearch = __decorate([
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
], HistorySearch);
exports.HistorySearchSchema = mongoose_1.SchemaFactory.createForClass(HistorySearch);
exports.HistorySearchSchema.index({ userId: -1 });
const HistorySearchSchemaFactory = () => {
    const main_schema = exports.HistorySearchSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.HistorySearchSchemaFactory = HistorySearchSchemaFactory;
//# sourceMappingURL=history-search.entity.js.map