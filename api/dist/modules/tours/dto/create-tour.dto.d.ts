import { TourType } from '../../tour-type/entities/tour.type.entity';
import { TourPrice } from '../entities/tour.price.schema';
import { TourSchedule } from '../entities/tour.schedule.schema';
import { TourHighlight } from '../entities/tour.highlight.schema';
import { User } from '@modules/users/entities/user.entity';
import { TravelType } from 'src/schemas/travel.type.schema';
import { Image } from 'src/schemas/images.schema';
import { Lang } from 'src/schemas/lang.schame';
export declare class CreateTourDto {
    location_go: string;
    destination: string;
    max_client: string;
    min_client: string;
    lang: Lang[];
    accept_cancel: Boolean;
    cancel_before_day?: Number;
    video?: String;
    images?: Image[];
    type: TourType;
    travel_type: TravelType;
    utilitiesIncluded?: String[];
    exclusionUtility?: String[];
    price?: TourPrice[];
    schedule?: TourSchedule[];
    highlight?: TourHighlight[];
    author?: User;
}
