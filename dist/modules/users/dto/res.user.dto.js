"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResuserDto = void 0;
const openapi = require("@nestjs/swagger");
class ResuserDto {
    constructor(data) {
        this.id = data?._id;
        this._id = data?._id;
        this.name = data?.name;
        this.created_at = data?.created_at;
        this.updated_at = data?.updated_at;
        this.first_login = data?.first_login;
        this.localtion = data?.localtion;
        this.notication = data?.notication;
        this.isFirstOrder = data?.isFirstOrder;
        this.email = data?.email;
        this.address = data?.address;
        this.is_active = data?.is_active;
        this.curency = data?.curency;
        this.lang = data?.lang;
        this.provider_code = data?.provider_code;
        this.whatsapp_contact = data?.whatsapp_contact;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { _id: { required: true, type: () => Object }, id: { required: true, type: () => Object }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date }, first_login: { required: true, type: () => Boolean }, localtion: { required: true, type: () => Boolean }, notication: { required: true, type: () => Boolean }, isFirstOrder: { required: true, type: () => Boolean }, email: { required: true, type: () => String }, name: { required: true, type: () => String }, address: { required: true, type: () => [Object] }, is_active: { required: true, type: () => String }, username: { required: true, type: () => String }, phone: { required: true, type: () => String }, curency: { required: true, type: () => require("../../curency/entities/curency.entity").Curency }, lang: { required: true, type: () => require("../../langs/entities/lang.entity").Lang }, provider_code: { required: true, type: () => require("../../vendor/entities/vendor.entity").Vendor }, whatsapp_contact: { required: true, type: () => String } };
    }
}
exports.ResuserDto = ResuserDto;
//# sourceMappingURL=res.user.dto.js.map