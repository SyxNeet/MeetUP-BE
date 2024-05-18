// ----------------------------------------------------------------------

export type IVendorFilterValue = string | string[] | number | number[];

export type IVendorFilters = {
    rating: string;
    gender: string[];
    category: string;
    colors: string[];
    priceRange: number[];
};

// ----------------------------------------------------------------------

export type IVendorReviewNewForm = {
    rating: number | null;
    review: string;
    name: string;
    email: string;
};

export type IVendorReview = {
    id: string;
    name: string;
    rating: number;
    comment: string;
    helpful: number;
    avatarUrl: string;
    isPurchased: boolean;
    attachments?: string[];
    postedAt: Date;
};

export type IVendorItem = {
    id: string;
    sku: string;
    name: string;
    code: string;
    price: number;
    taxes: number;
    tags: string[];
    gender: string;
    sizes: string[];
    publish: string;
    coverUrl: string;
    images: string[];
    colors: string[];
    quantity: number;
    category: string;
    available: number;
    totalSold: number;
    description: string;
    totalRatings: number;
    totalReviews: number;
    inventoryType: string;
    subDescription: string;
    priceSale: number | null;
    reviews: IVendorReview[];
    createdAt: Date;
    ratings: {
        name: string;
        starCount: number;
        reviewCount: number;
    }[];
    saleLabel: {
        enabled: boolean;
        content: string;
    };
    newLabel: {
        enabled: boolean;
        content: string;
    };
    is_active: string
};

export type IVendorTableFilterValue = string | string[];

export type IVendorTableFilters = {
    stock: string[];
    publish: string[];
    limit: number,
    page: number,
};
