import { TourContentService } from '@modules/tour-content/tour.content.service';
import { Inject, Injectable } from '@nestjs/common';
import { SearchDto } from './dto/search.dto';
import { ToursService } from '@modules/tours/tours.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';

@Injectable()
export class AppService {
    constructor(
        @Inject('ToursRepositoryInterface')
        private readonly main_repository: ToursRepositoryInterface,
        private tourService: ToursService
    ) {
    }

    async getHomeTour(
        body: SearchDto
    ) {
        let data: any = [];
        // Lấy location
        data.push({
            title: "Location",
            type: 'travel-tour-location',
            style: 'horizontal', // Vertical
        })
        // Lấy Bestchoice this month
        data.push({
            id: "66482a46684a48719f0eec44",
            title: "Best choice this month",
            type: 'travel-tour',
            style: "slide",
            children: await this.tourService.getTourByTravelType("66482a46684a48719f0eec44")
        })

        // Lấy theo travel-type
        data.push({
            id: "662f68a40952fc0c15589399",
            title: "Culture",
            type: 'travel-tour',
            style: 'horizontal',
            children: await this.tourService.getTourByTravelType("662f68a40952fc0c15589399")
        })

        data.push({
            id: "66482a24684a48719f0eec42",
            title: "Advantures",
            type: 'travel-tour',
            style: 'horizontal',
            children: await this.tourService.getTourByTravelType("66482a24684a48719f0eec42")
        })

        data.push({
            id: "66482a42684a48719f0eec43",
            title: "Food tour",
            type: 'travel-tour',
            style: 'horizontal',
            children: await this.tourService.getTourByTravelType("66482a42684a48719f0eec43")
        })

        return data;
    }

    
}
