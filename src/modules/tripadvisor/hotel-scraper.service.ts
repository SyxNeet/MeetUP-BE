import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import * as cheerio from 'cheerio';
import * as puppeteer from 'puppeteer';

@Injectable()
export class HotelScraperService {
    constructor(private readonly httpService: HttpService) { }

    private parseHotelPage(html: string): any {
        const $ = cheerio.load(html);
        const scriptData = $('script:contains("aggregateRating")').html();
        const basicData = JSON.parse(scriptData);
        const description = $('div.fIrGe._T').text();
        const amenities = [];
        $('div[data-test-target="amenity"]').each((_, element) => {
            amenities.push($(element).text());
        });
        const reviews = [];
        $('div[data-reviewid]').each((_, element) => {
            const title = $(element).find('div[data-test-target="review-title"] a span span').text();
            const text = $(element).find('span[data-test-target="review-text"] span').text();
            const rate = $(element).find('div[data-test-target="review-rating"] span').attr('class');
            const tripDate = $(element).find('span:contains("Date of stay")').text();
            reviews.push({
                title,
                text,
                rate: rate ? parseInt(rate.split('ui_bubble_rating')[-1].split('_')[-1].replace('0', '')) : null,
                tripDate,
            });
        });

        return {
            basicData,
            description,
            amenities,
            reviews,
        };
    }

    async scrapeHotel(url: string, maxReviewPages?: number): Promise<any> {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        await page.goto(url, { waitUntil: 'networkidle2' });
    
        const content = await page.content();
        return content;
        let hotelData = this.parseHotelPage(content);

        const totalReviews = hotelData.basicData.aggregateRating.reviewCount;
        const totalReviewPages = Math.ceil(totalReviews / 10);
        const reviewPagesToScrape = maxReviewPages && maxReviewPages < totalReviewPages ? maxReviewPages : totalReviewPages;
    
        for (let i = 1; i < reviewPagesToScrape; i++) {
          const reviewUrl = url.replace('-Reviews-', `-Reviews-or${i * 10}-`);
          await page.goto(reviewUrl, { waitUntil: 'networkidle2' });
          const reviewContent = await page.content(); 
          const reviewData = this.parseHotelPage(reviewContent);
          hotelData.reviews.push(...reviewData.reviews);
        }
    
        await browser.close();
        console.log(`Scraped one hotel data with ${hotelData.reviews.length} reviews`);
        return hotelData;
    }
}
