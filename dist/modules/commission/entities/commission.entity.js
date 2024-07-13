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
exports.CommisisonSchemaFactory = exports.CommissionSchema = exports.Commission = exports.COMMISSION_TYPE = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
var COMMISSION_TYPE;
(function (COMMISSION_TYPE) {
    COMMISSION_TYPE["COMMISISON"] = "COMMISISON";
    COMMISSION_TYPE["COMMISSION_FIRST_DEAL"] = "COMMISSION_FIRST_DEAL";
})(COMMISSION_TYPE || (exports.COMMISSION_TYPE = COMMISSION_TYPE = {}));
let Commission = class Commission extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { order_id: { required: true, type: () => String }, commisison: { required: true, type: () => Number }, commisison_type: { required: true, enum: require("./commission.entity").COMMISSION_TYPE } };
    }
};
exports.Commission = Commission;
__decorate([
    (0, mongoose_2.Prop)({
        type: mongoose_1.SchemaTypes.ObjectId,
        required: true,
    }),
    __metadata("design:type", String)
], Commission.prototype, "order_id", void 0);
__decorate([
    (0, mongoose_2.Prop)({
        type: Number,
        required: true,
    }),
    __metadata("design:type", Number)
], Commission.prototype, "commisison", void 0);
__decorate([
    (0, mongoose_2.Prop)({
        type: String,
        default: COMMISSION_TYPE.COMMISISON,
        enum: COMMISSION_TYPE,
    }),
    __metadata("design:type", String)
], Commission.prototype, "commisison_type", void 0);
exports.Commission = Commission = __decorate([
    (0, mongoose_2.Schema)({
        timestamps: {
            createdAt: 'created_at',
            updatedAt: 'updated_at',
        },
        toJSON: {
            getters: true,
            virtuals: true,
        },
    })
], Commission);
exports.CommissionSchema = mongoose_2.SchemaFactory.createForClass(Commission);
exports.CommissionSchema.index({ order_id: -1 });
const CommisisonSchemaFactory = () => {
    const main_schema = exports.CommissionSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.CommisisonSchemaFactory = CommisisonSchemaFactory;
//# sourceMappingURL=commission.entity.js.map