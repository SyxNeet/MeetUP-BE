import { VendorRepository } from '@modules/shared/repositories/vendor.repository';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Vendor, VendorSchemaFactory } from './entities/vendor.entity';
import { VendorService } from './vendor.service';
import { VendorController } from './vendor.controller';

@Module({
    imports: [
        MongooseModule.forFeatureAsync([
            {
                name: Vendor.name,
                useFactory: VendorSchemaFactory,
                inject: [],
                imports: [
                    MongooseModule.forFeature([
                    ]),
                ],
            },
        ]),
    ],
    controllers: [VendorController],
    providers: [
        VendorService,
        { provide: 'VendorRepositoryInterface', useClass: VendorRepository },
    ],
    exports: [VendorService],
})
export class VendorModule { }
