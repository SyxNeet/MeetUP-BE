import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
export declare function ApiDocsPagination(entity: string): <TFunction extends Function, Y>(target: object | TFunction, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
export declare function ApiBodyWithSingleFile(name?: string, body_properties?: object, required_properties?: string[], local_options?: MulterOptions): <TFunction extends Function, Y>(target: object | TFunction, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
