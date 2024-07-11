"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelScraperService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const cheerio = require("cheerio");
const puppeteer = require("puppeteer");
let HotelScraperService = class HotelScraperService {
    constructor(httpService) {
        this.httpService = httpService;
    }
    parseHotelPage(html) {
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
    async scrapeHotel(url, maxReviewPages) {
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
};
exports.HotelScraperService = HotelScraperService;
exports.HotelScraperService = HotelScraperService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], HotelScraperService);
//# sourceMappingURL=hotel-scraper.service.js.map