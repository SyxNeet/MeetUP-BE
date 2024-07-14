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
exports.NoticationSchemaFactory = exports.NoticationSchema = exports.Notication = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_entity_1 = require("./user.entity");
const class_transformer_1 = require("class-transformer");
const status_enum_1 = require("../enums/status.enum");
const base_entity_1 = require("../base/base.entity");
let Notication = class Notication extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { data: { required: true, type: () => Object }, title: { required: true, type: () => Object }, content: { required: true, type: () => Object }, type: { required: true, type: () => Object }, is_read: { required: true, type: () => Boolean }, is_status: { required: true, enum: require("../enums/status.enum").EStatus }, userId: { required: true, type: () => String } };
    }
};
exports.Notication = Notication;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.Mixed
    }),
    __metadata("design:type", Object)
], Notication.prototype, "data", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String
    }),
    __metadata("design:type", String)
], Notication.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String
    }),
    __metadata("design:type", String)
], Notication.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String
    }),
    __metadata("design:type", String)
], Notication.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: false,
    }),
    __metadata("design:type", Boolean)
], Notication.prototype, "is_read", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: status_enum_1.EStatus,
        default: status_enum_1.EStatus.sendcreate,
    }),
    __metadata("design:type", String)
], Notication.prototype, "is_status", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    (0, class_transformer_1.Type)(() => user_entity_1.User),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", String)
], Notication.prototype, "userId", void 0);
exports.Notication = Notication = __decorate([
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
], Notication);
exports.NoticationSchema = mongoose_1.SchemaFactory.createForClass(Notication);
exports.NoticationSchema.index({ userId: -1 });
const NoticationSchemaFactory = () => {
    const main_schema = exports.NoticationSchema;
    return main_schema;
};
exports.NoticationSchemaFactory = NoticationSchemaFactory;
//# sourceMappingURL=notication.entity.js.map