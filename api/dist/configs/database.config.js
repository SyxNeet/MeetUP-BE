"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DATABASE_CONFIG = void 0;
require("../infrastructure/utils/dotenv");
const SUPPORTED_DB_TYPES = ['mysql', 'mariadb', 'mssql', 'mongodb'];
exports.DATABASE_CONFIG = {
    type: (process.env.DB_TYPE ?? 'mongodb'),
    url: process.env.DATABASE_MONGODB_URL ?? '',
    autoLoadEntities: true,
};
//# sourceMappingURL=database.config.js.map