"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResVendorListDto = exports.ResVendorDto = void 0;
const openapi = require("@nestjs/swagger");
const image_dto_1 = require("../../shared/dto/image.dto");
class ResVendorDto {
    constructor(data, lang, default_lang) {
        this.id = data?._id;
        this._id = data?._id;
        this.name = data?.name;
        this.phone = data?.phone;
        this.email = data?.email;
        this.is_active = data?.is_active;
        this.is_verify = data?.is_verify;
        this.whatsapp = data?.whatsapp;
        this.code = data?.code;
        this.avatar = data?.avatar ? new image_dto_1.ImageDtoType(data?.avatar) : null;
        this.companyName = data?.companyName;
        this.representative = data?.representative;
        this.hotline = data?.hotline;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { _id: { required: true, type: () => Object }, id: { required: true, type: () => Object }, name: { required: true, type: () => String }, phone: { required: true, type: () => String }, email: { required: true, type: () => String }, is_active: { required: true, type: () => String }, is_verify: { required: true, type: () => String }, whatsapp: { required: true, type: () => String }, code: { required: true, type: () => String }, avatar: { required: false, type: () => Object, nullable: true }, companyName: { required: true, type: () => String }, representative: { required: true, type: () => String }, hotline: { required: true, type: () => Object } };
    }
}
exports.ResVendorDto = ResVendorDto;
class ResVendorListDto {
    constructor(data) {
        this.id = data?._id;
        this._id = data?._id;
        this.name = data?.name;
        this.phone = data?.phone;
        this.email = data?.email;
        this.is_active = data?.is_active;
        this.is_verify = data?.is_verify;
        this.whatsapp = data?.whatsapp;
        this.code = data?.code;
        this.avatar = data?.avatar ? new image_dto_1.ImageDtoType(data?.avatar) : null;
        this.companyName = data?.companyName;
        this.representative = data?.representative;
        this.hotline = data?.hotline;
        this.revenue = data?.revenue;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { _id: { required: true, type: () => Object }, id: { required: true, type: () => Object }, name: { required: true, type: () => String }, phone: { required: true, type: () => String }, email: { required: true, type: () => String }, is_active: { required: true, type: () => String }, is_verify: { required: true, type: () => String }, whatsapp: { required: true, type: () => String }, code: { required: true, type: () => String }, avatar: { required: false, type: () => Object, nullable: true }, companyName: { required: true, type: () => String }, representative: { required: true, type: () => String }, hotline: { required: true, type: () => Object }, revenue: { required: true, type: () => Object } };
    }
}
exports.ResVendorListDto = ResVendorListDto;
//# sourceMappingURL=res.vendor.dto.js.map