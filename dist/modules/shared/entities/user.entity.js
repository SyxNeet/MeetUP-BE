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
exports.UserSchemaFactory = exports.UserSchema = exports.User = exports.GENDER = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const class_transformer_1 = require("class-transformer");
const mongoose_2 = require("mongoose");
const base_entity_1 = require("../base/base.entity");
const user_role_entity_1 = require("../../user-roles/entities/user-role.entity");
const common_type_1 = require("../types/common.type");
const lang_entity_1 = require("../../langs/entities/lang.entity");
const curency_entity_1 = require("../../curency/entities/curency.entity");
const status_enum_1 = require("../enums/status.enum");
const vendor_entity_1 = require("../../vendor/entities/vendor.entity");
const address_entity_1 = require("./address.entity");
const files_entity_1 = require("../../files/entities/files.entity");
var GENDER;
(function (GENDER) {
    GENDER["MALE"] = "Male";
    GENDER["FEMALE"] = "Female";
    GENDER["OTHER"] = "Other";
})(GENDER || (exports.GENDER = GENDER = {}));
let User = class User extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, birthday: { required: true, type: () => String }, username: { required: true, type: () => String }, phone: { required: true, type: () => String }, email: { required: true, type: () => String }, password: { required: true, type: () => String }, email_verified_at: { required: true, type: () => String, nullable: true }, address: { required: true, type: () => [require("./address.entity").Address] }, is_active: { required: true, enum: require("../enums/status.enum").EStatus }, price: { required: true, type: () => Number }, gender: { required: true, enum: require("./user.entity").GENDER }, role: { required: true, type: () => require("../../user-roles/entities/user-role.entity").UserRole }, avatar: { required: true, type: () => String }, photo: { required: true, type: () => require("../../files/entities/files.entity").Files }, interested_languages: { required: true, enum: require("../types/common.type").LANGUAGES, isArray: true }, stripe_customer_id: { required: true, type: () => String }, current_refresh_token: { required: true, type: () => String }, google: { required: true, type: () => Object }, facebook: { required: true, type: () => Object }, whatsapp: { required: true, type: () => Object }, apple: { required: true, type: () => Object }, wechat: { required: true, type: () => Object }, last_logout: { required: true, type: () => Date }, last_login: { required: true, type: () => Date }, first_login: { required: true, type: () => Boolean }, curency: { required: true, type: () => require("../../curency/entities/curency.entity").Curency }, lang: { required: true, type: () => require("../../langs/entities/lang.entity").Lang }, provider_code: { required: true, type: () => require("../../vendor/entities/vendor.entity").Vendor }, whatsapp_contact: { required: true, type: () => String }, notication: { required: true, type: () => Boolean }, localtion: { required: true, type: () => Boolean }, isFirstOrder: { required: true, type: () => Boolean } };
    }
};
exports.User = User;
__decorate([
    (0, mongoose_1.Prop)({}),
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        match: /^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/,
    }),
    __metadata("design:type", String)
], User.prototype, "birthday", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        unique: true,
    }),
    __metadata("design:type", String)
], User.prototype, "username", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        match: /^([+]\d{2})?\d{10}$/,
    }),
    __metadata("design:type", String)
], User.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        match: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
    }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
    }),
    (0, class_transformer_1.Exclude)(),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], User.prototype, "email_verified_at", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: address_entity_1.AddressSchema,
            },
        ],
    }),
    (0, class_transformer_1.Type)(() => address_entity_1.Address),
    __metadata("design:type", Array)
], User.prototype, "address", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: status_enum_1.EStatus,
        default: status_enum_1.EStatus.approved,
    }),
    __metadata("design:type", String)
], User.prototype, "is_active", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], User.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        enum: GENDER,
    }),
    __metadata("design:type", String)
], User.prototype, "gender", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_role_entity_1.UserRole.name,
    }),
    (0, class_transformer_1.Type)(() => user_role_entity_1.UserRole),
    (0, class_transformer_1.Transform)((value) => value.obj?.role?.name, { toClassOnly: true }),
    __metadata("design:type", user_role_entity_1.UserRole)
], User.prototype, "role", void 0);
__decorate([
    (0, mongoose_1.Prop)({}),
    __metadata("design:type", String)
], User.prototype, "avatar", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: files_entity_1.Files.name,
        autopopulate: true,
    }),
    __metadata("design:type", files_entity_1.Files)
], User.prototype, "photo", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [String],
        enum: common_type_1.LANGUAGES,
    }),
    __metadata("design:type", Array)
], User.prototype, "interested_languages", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: 'cus_mock_id',
    }),
    (0, class_transformer_1.Exclude)(),
    __metadata("design:type", String)
], User.prototype, "stripe_customer_id", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    (0, class_transformer_1.Exclude)(),
    __metadata("design:type", String)
], User.prototype, "current_refresh_token", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], User.prototype, "google", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], User.prototype, "facebook", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], User.prototype, "whatsapp", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], User.prototype, "apple", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], User.prototype, "wechat", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null }),
    __metadata("design:type", Date)
], User.prototype, "last_logout", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null }),
    __metadata("design:type", Date)
], User.prototype, "last_login", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], User.prototype, "first_login", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: curency_entity_1.Curency.name,
    }),
    __metadata("design:type", curency_entity_1.Curency)
], User.prototype, "curency", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: lang_entity_1.Lang.name,
    }),
    __metadata("design:type", lang_entity_1.Lang)
], User.prototype, "lang", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: vendor_entity_1.Vendor.name,
        autopopulate: true,
    }),
    (0, class_transformer_1.Type)(() => vendor_entity_1.Vendor),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", vendor_entity_1.Vendor)
], User.prototype, "provider_code", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], User.prototype, "whatsapp_contact", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: true
    }),
    __metadata("design:type", Boolean)
], User.prototype, "notication", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: true
    }),
    __metadata("design:type", Boolean)
], User.prototype, "localtion", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: true
    }),
    __metadata("design:type", Boolean)
], User.prototype, "isFirstOrder", void 0);
exports.User = User = __decorate([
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
], User);
exports.UserSchema = mongoose_1.SchemaFactory.createForClass(User);
exports.UserSchema.index({ email: -1 });
exports.UserSchema.index({ whatsapp_contact: -1 });
const UserSchemaFactory = (flash_card_model, collection_model) => {
    const user_schema = exports.UserSchema;
    user_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        await Promise.all([
            flash_card_model
                .deleteMany({
                user: user._id,
            })
                .exec(),
            collection_model
                .deleteMany({
                user: user._id,
            })
                .exec(),
        ]);
        return next();
    });
    user_schema.virtual('default_address').get(function () {
        if (this.address.length) {
            return `${(this.address[0].street && ' ') || ''}${this.address[0].city} ${this.address[0].state} ${this.address[0].country}`;
        }
    });
    return user_schema;
};
exports.UserSchemaFactory = UserSchemaFactory;
//# sourceMappingURL=user.entity.js.map