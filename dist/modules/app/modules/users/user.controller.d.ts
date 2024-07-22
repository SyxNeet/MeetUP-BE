import { AppUserService } from './user.service';
export declare class AppUserController {
    private readonly mainService;
    constructor(mainService: AppUserService);
    getTourReviewByIdOverview(req: any): Promise<any>;
    getOrderPay(req: any): Promise<any>;
}
