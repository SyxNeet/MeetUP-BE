import useSWR from 'swr';
import { useMemo } from 'react';

import { fetcher, endpoints } from 'src/utils/axios';

import { IVendorItem } from 'src/types/vendor';

// ----------------------------------------------------------------------

export function useGetTours(query: any) {
    const URL = query ? [endpoints.tour.list, { params: query }] : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            count: (data?.count) || 0,
            tours: (data?.items as IVendorItem[]) || [],
            toursLoading: isLoading,
            toursError: error,
            toursValidating: isValidating,
            toursEmpty: !isLoading && !data?.items.length,
        }),
        [data?.count, data?.items, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetTour(tourId: string) {
    const URL = tourId ? `${endpoints.tour.details}/${tourId}` : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            tour: data as IVendorItem,
            tourLoading: isLoading,
            tourError: error,
            tourValidating: isValidating,
        }),
        [data, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useSearchTours(query: string) {
    const URL = query ? [endpoints.product.search, { params: { query } }] : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, {
        keepPreviousData: true,
    });

    const memoizedValue = useMemo(
        () => ({
            searchResults: (data?.results as IVendorItem[]) || [],
            searchLoading: isLoading,
            searchError: error,
            searchValidating: isValidating,
            searchEmpty: !isLoading && !data?.results.length,
        }),
        [data?.results, error, isLoading, isValidating]
    );

    return memoizedValue;
}
