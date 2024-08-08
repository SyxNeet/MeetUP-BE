import { Logger, Module, Provider } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { AuthService } from './auth.service';
import { JwtAccessTokenStrategy } from './strategies/jwt-access-token.strategy';
import { JwtRefreshTokenStrategy } from './strategies/jwt-refresh-token.strategy';
import { LocalStrategy } from './strategies/local.strategy';
import { AuthController } from './auth.controller';
import { PassportModule } from '@nestjs/passport';
import { HttpModule } from '@nestjs/axios';
import { OtpRepository } from './repositories/otp.repository';
import { MongooseModule } from '@nestjs/mongoose';
import { Otp, OtpSchema } from '../shared/entities/otp.entity';
import { Vendor, VendorSchema } from '@modules/vendor/entities/vendor.entity';
import { VendorRepository } from '@modules/shared/repositories/vendor.repository';
import { AppOrderModule } from '@modules/app/modules/orders/order.module';


@Module({
  imports: [
    UsersModule,
    PassportModule,
    HttpModule,
    JwtModule.register({}),
    MongooseModule.forFeature([
			{ name: Otp.name, schema: OtpSchema },
			{ name: Vendor.name, schema: VendorSchema },
		]),
    AppOrderModule,
  ],
  controllers: [AuthController],
  providers: [
    Logger,
    AuthService,
    LocalStrategy,
    JwtAccessTokenStrategy,
    JwtRefreshTokenStrategy,
    { provide: 'OtpRepositoryInterface', useClass: OtpRepository },
    { provide: 'VendorRepositoryInterface', useClass: VendorRepository },
  ],
  exports: [
    AuthService
  ]
})
export class AuthModule { }
