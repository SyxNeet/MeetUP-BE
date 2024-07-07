import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { Wifi } from '../entities/wifi.entity';

export interface WifiRepositoryInterface extends BaseRepositoryInterface<Wifi> {
    getVendorByName(name: string): Promise<Wifi>;
};
