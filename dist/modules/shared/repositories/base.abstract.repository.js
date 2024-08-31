"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepositoryAbstract = void 0;
class BaseRepositoryAbstract {
    constructor(model) {
        this.model = model;
        this.model = model;
    }
    async create(dto) {
        const created_data = await this.model.create(dto);
        return created_data.save();
    }
    async findOneById(id, projection, options) {
        const item = await this.model.findById(id, projection, options);
        return item;
    }
    async findOneByCondition(condition = {}, projection, options) {
        return await this.model
            .findOne({
            ...condition,
            deleted_at: null,
        }, projection, options)
            .exec();
    }
    async findAll(condition, projection, options) {
        const [count, items] = await Promise.all([
            this.model.countDocuments({ ...condition, deleted_at: null }),
            this.model.find({ ...condition, deleted_at: null }, projection, options),
        ]);
        return {
            count,
            items,
        };
    }
    async findCount(condition, projection, options) {
        return this.model.countDocuments({ ...condition, deleted_at: null });
    }
    async findAllNoCount(condition, projection, options) {
        return await this.model.find({ ...condition, deleted_at: null }, projection, options);
    }
    async update(id, dto) {
        await this.model
            .updateOne({ _id: id, deleted_at: null }, dto, { new: true })
            .exec();
        return await this.model.findById(id).exec();
    }
    async active(id) {
        await this.model
            .updateOne({ _id: id }, { deleted_at: null }, { new: true })
            .exec();
        return await this.model.findById(id).exec();
    }
    async updateCondition(condition, dto) {
        await this.model
            .updateMany({ ...condition }, dto, { new: true })
            .exec();
        return true;
    }
    ;
    async softDelete(id) {
        const delete_item = await this.model.findById(id);
        if (!delete_item) {
            return false;
        }
        return !!(await this.model
            .findByIdAndUpdate(id, { deleted_at: new Date() })
            .exec());
    }
    async permanentlyDelete(id) {
        const delete_item = await this.model.findById(id);
        if (!delete_item) {
            return false;
        }
        return !!(await this.model.findOneAndDelete({ _id: id }));
    }
}
exports.BaseRepositoryAbstract = BaseRepositoryAbstract;
//# sourceMappingURL=base.abstract.repository.js.map