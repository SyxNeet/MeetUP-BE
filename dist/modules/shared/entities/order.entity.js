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
exports.OrderSchemaFactory = exports.OrderSchema = exports.Order = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_entity_1 = require("../base/base.entity");
const class_transformer_1 = require("class-transformer");
const user_entity_1 = require("./user.entity");
const tour_entity_1 = require("./tour.entity");
const vendor_entity_1 = require("../../vendor/entities/vendor.entity");
class TotalPrice {
    static _OPENAPI_METADATA_FACTORY() {
        return { total: { required: true, type: () => Number }, total_cost: { required: true, type: () => Number }, total_convert_vn: { required: true, type: () => Number }, discount: { required: true, type: () => Number } };
    }
}
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        default: 0,
        type: Number
    }),
    __metadata("design:type", Number)
], TotalPrice.prototype, "total", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: 0,
        type: Number
    }),
    __metadata("design:type", Number)
], TotalPrice.prototype, "total_cost", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: 0,
        type: Number
    }),
    __metadata("design:type", Number)
], TotalPrice.prototype, "total_convert_vn", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        default: 0,
        type: Number
    }),
    __metadata("design:type", Number)
], TotalPrice.prototype, "discount", void 0);
class LineItem {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Object }, quality: { required: true, type: () => Number }, price: { required: true, type: () => Number }, total: { required: true, type: () => Number }, total_cost: { required: true, type: () => Number }, discount: { required: true, type: () => Number } };
    }
}
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.SchemaTypes.ObjectId
    }),
    __metadata("design:type", Object)
], LineItem.prototype, "id", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], LineItem.prototype, "quality", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], LineItem.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], LineItem.prototype, "total", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], LineItem.prototype, "total_cost", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], LineItem.prototype, "discount", void 0);
class ExtensionLineItem {
    static _OPENAPI_METADATA_FACTORY() {
        return { type: { required: true, type: () => String }, id: { required: true, type: () => Object }, name: { required: true, type: () => String }, unit: { required: true, type: () => String }, quality: { required: true, type: () => Number }, price: { required: true, type: () => Number }, total: { required: true, type: () => Number }, discount: { required: true, type: () => Number } };
    }
}
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: String
    }),
    __metadata("design:type", String)
], ExtensionLineItem.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.SchemaTypes.ObjectId
    }),
    __metadata("design:type", Object)
], ExtensionLineItem.prototype, "id", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String
    }),
    __metadata("design:type", String)
], ExtensionLineItem.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String
    }),
    __metadata("design:type", String)
], ExtensionLineItem.prototype, "unit", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Number
    }),
    __metadata("design:type", Number)
], ExtensionLineItem.prototype, "quality", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Number
    }),
    __metadata("design:type", Number)
], ExtensionLineItem.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Number
    }),
    __metadata("design:type", Number)
], ExtensionLineItem.prototype, "total", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: Number
    }),
    __metadata("design:type", Number)
], ExtensionLineItem.prototype, "discount", void 0);
let Order = class Order extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { date: { required: true, type: () => String }, price: { required: true, type: () => TotalPrice }, pick_up: { required: true, type: () => String }, address: { required: true, type: () => String }, name: { required: true, type: () => String }, email: { required: true, type: () => String }, whatsapp: { required: true, type: () => String }, messager: { required: true, type: () => String }, type: { required: true, type: () => String }, product_id: { required: true, type: () => require("./tour.entity").Tour }, line_item: { required: true, type: () => [LineItem] }, extension: { required: true, type: () => [ExtensionLineItem] }, type_pay: { required: true, type: () => String }, customer_id: { required: true, type: () => Object }, status: { required: true, type: () => String }, channel: { required: true, type: () => String }, callback: { required: true, type: () => String }, code: { required: true, type: () => String }, data_pay: { required: true, type: () => Object }, total: { required: true, type: () => Number }, pax: { required: true, type: () => Number }, commission: { required: true, type: () => Number }, provider_code: { required: true, type: () => require("../../vendor/entities/vendor.entity").Vendor }, vendorId: { required: true, type: () => require("../../vendor/entities/vendor.entity").Vendor } };
    }
};
exports.Order = Order;
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], Order.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: TotalPrice,
        required: true
    }),
    __metadata("design:type", TotalPrice)
], Order.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], Order.prototype, "pick_up", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], Order.prototype, "address", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: String,
    }),
    __metadata("design:type", String)
], Order.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: String,
    }),
    __metadata("design:type", String)
], Order.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], Order.prototype, "whatsapp", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], Order.prototype, "messager", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: String
    }),
    __metadata("design:type", String)
], Order.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.SchemaTypes.ObjectId,
        ref: tour_entity_1.Tour.name
    }),
    (0, class_transformer_1.Type)(() => tour_entity_1.Tour),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", tour_entity_1.Tour)
], Order.prototype, "product_id", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [{
                type: LineItem,
                required: true
            }],
    }),
    __metadata("design:type", Array)
], Order.prototype, "line_item", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [{
                type: ExtensionLineItem,
                required: true
            }],
    }),
    __metadata("design:type", Array)
], Order.prototype, "extension", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], Order.prototype, "type_pay", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.ObjectId,
        ref: user_entity_1.User.name,
    }),
    (0, class_transformer_1.Type)(() => user_entity_1.User),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", Object)
], Order.prototype, "customer_id", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        default: "pending",
        required: true
    }),
    __metadata("design:type", String)
], Order.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        default: "app"
    }),
    __metadata("design:type", String)
], Order.prototype, "channel", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], Order.prototype, "callback", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], Order.prototype, "code", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed
    }),
    __metadata("design:type", Object)
], Order.prototype, "data_pay", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], Order.prototype, "total", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], Order.prototype, "pax", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Number,
        default: 0
    }),
    __metadata("design:type", Number)
], Order.prototype, "commission", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: vendor_entity_1.Vendor.name,
        autopopulate: true,
    }),
    (0, class_transformer_1.Type)(() => vendor_entity_1.Vendor),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", vendor_entity_1.Vendor)
], Order.prototype, "provider_code", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: vendor_entity_1.Vendor.name,
    }),
    (0, class_transformer_1.Type)(() => vendor_entity_1.Vendor),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", vendor_entity_1.Vendor)
], Order.prototype, "vendorId", void 0);
exports.Order = Order = __decorate([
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
], Order);
exports.OrderSchema = mongoose_1.SchemaFactory.createForClass(Order);
exports.OrderSchema.index({ customer_id: -1 });
exports.OrderSchema.index({ customer_id: -1, type: -1 });
exports.OrderSchema.index({ code: -1 }, { unique: true });
const OrderSchemaFactory = () => {
    const main_schema = exports.OrderSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.OrderSchemaFactory = OrderSchemaFactory;
//# sourceMappingURL=order.entity.js.map