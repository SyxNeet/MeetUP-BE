import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateVendorDto } from './dto/create-tour-type.dto';
import { Vendor } from './entities/vendor.entity';
import { VendorService } from './vendor.service';
import { VendorListDto } from './dto/vendor-list.dto';
export declare class VendorController {
    private readonly mainService;
    constructor(mainService: VendorService);
    findAll(query: VendorListDto, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(body: CreateVendorDto, req: any): Promise<Vendor>;
    update(id: string, body: CreateVendorDto, req: any): Promise<Vendor>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
