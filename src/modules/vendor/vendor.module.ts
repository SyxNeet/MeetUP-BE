import { VendorRepository } from '@modules/shared/repositories/vendor.repository';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Vendor, VendorSchema } from './entities/vendor.entity';
import { VendorService } from './vendor.service';
import { VendorController } from './vendor.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Vendor.name,
        schema: VendorSchema,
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
export class VendorModule {}
