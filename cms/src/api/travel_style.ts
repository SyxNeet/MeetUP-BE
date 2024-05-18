import useSWR from 'swr';
import { useMemo } from 'react';

import { fetcher, endpoints } from 'src/utils/axios';

import { IVendorItem } from 'src/types/vendor';

// ----------------------------------------------------------------------

export function useGetTravelStyles(query: any) {
    const URL = query ? [endpoints.travelStyle.list, { params: query }] : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            travelStyleCount: (data?.count) || 0,
            travelStyles: (data?.items as IVendorItem[]) || [],
            travelStylesLoading: isLoading,
            travelStylesError: error,
            travelStylesValidating: isValidating,
            travelStylesEmpty: !isLoading && !data?.items.length,
        }),
        [data?.count, data?.items, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetTravelStyle(tourId: string) {
    const URL = tourId ? `${endpoints.travelStyle.details}/${tourId}` : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            travelStyle: data as IVendorItem,
            travelStyleLoading: isLoading,
            travelStyleError: error,
            travelStyleValidating: isValidating,
        }),
        [data, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useSearchTravelStyles(query: string) {
    const URL = query ? [endpoints.travelStyle.search, { params: { query } }] : '';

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
