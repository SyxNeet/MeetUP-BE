import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateVendorDto } from './dto/create-tour-type.dto';
import { Vendor } from './entities/vendor.entity';
import { VendorService } from './vendor.service';
export declare class VendorController {
    private readonly mainService;
    constructor(mainService: VendorService);
    findAll(page: number, limit: number, query: any, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(body: CreateVendorDto, req: any): Promise<Vendor>;
    update(id: string, body: CreateVendorDto, req: any): Promise<Vendor>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
