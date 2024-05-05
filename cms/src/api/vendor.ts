import useSWR from 'swr';
import { useMemo } from 'react';

import { fetcher, endpoints } from 'src/utils/axios';

import { IVendorItem } from 'src/types/vendor';

// ----------------------------------------------------------------------

export function useGetVendors(query: any) {
    const URL = query ? [endpoints.vendor.list, { params: query }] : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            vendors: (data?.items as IVendorItem[]) || [],
            vendorsLoading: isLoading,
            vendorsError: error,
            vendorsValidating: isValidating,
            vendorsEmpty: !isLoading && !data?.items.length,
        }),
        [data?.items, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetVendor(vendorId: string) {
    const URL = vendorId ? `${endpoints.vendor.details}/${vendorId}` : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            vendor: data as IVendorItem,
            vendorLoading: isLoading,
            vendorError: error,
            vendorValidating: isValidating,
        }),
        [data, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useSearchVendors(query: string) {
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
