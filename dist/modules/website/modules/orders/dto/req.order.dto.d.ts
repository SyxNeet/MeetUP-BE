import { AppCreateOrderDto } from "./app-create-order.dto";
export declare class ReqOrderDto {
    limit: number;
    page: number;
}
declare const ReqUpdateOrderDto_base: import("@nestjs/common").Type<Partial<Omit<AppCreateOrderDto, never>>>;
export declare class ReqUpdateOrderDto extends ReqUpdateOrderDto_base {
}
export {};
