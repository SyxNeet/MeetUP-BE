"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResCurencyItem = void 0;
const openapi = require("@nestjs/swagger");
class ResCurencyItem {
    constructor(data) {
        this._id = data._id;
        this.id = data._id;
        this.name = data.name;
        this.buy = data.buy;
        this.sell = data.sell;
        this.transfer = data.transfer;
        this.icon = data.icon;
        this.symbol = data.symbol;
        this.slug = data.slug;
        this.is_default = data.is_default;
        this.created_at = data.created_at;
        this.updated_at = data.updated_at;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { _id: { required: true, type: () => Object }, id: { required: true, type: () => Object }, name: { required: true, type: () => String }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date }, is_default: { required: true, type: () => Boolean }, buy: { required: true, type: () => Number }, sell: { required: true, type: () => Number }, transfer: { required: true, type: () => Number }, icon: { required: true, type: () => String }, symbol: { required: true, type: () => String }, slug: { required: true, type: () => String } };
    }
}
exports.ResCurencyItem = ResCurencyItem;
//# sourceMappingURL=res.curency.dto.js.map