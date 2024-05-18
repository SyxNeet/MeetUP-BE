import useSWR from 'swr';
import { useMemo } from 'react';

import { fetcher, endpoints } from 'src/utils/axios';

import { ILangItem } from 'src/types/lang';

// ----------------------------------------------------------------------

export function useGetLangs(query: any) {
    const URL = query ? [endpoints.lang.list, { params: query }] : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            langsCount: (data?.count) || 0,
            langs: (data?.items as ILangItem[]) || [],
            langsLoading: isLoading,
            langsError: error,
            langsValidating: isValidating,
            langsEmpty: !isLoading && !data?.items.length,
        }),
        [data?.count, data?.items, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetLang(tourId: string) {
    const URL = tourId ? `${endpoints.lang.details}/${tourId}` : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            lang: data as ILangItem,
            langLoading: isLoading,
            langError: error,
            langValidating: isValidating,
        }),
        [data, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useSearchLangs(query: string) {
    const URL = query ? [endpoints.lang.search, { params: { query } }] : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, {
        keepPreviousData: true,
    });

    const memoizedValue = useMemo(
        () => ({
            searchResults: (data?.results as ILangItem[]) || [],
            searchLoading: isLoading,
            searchError: error,
            searchValidating: isValidating,
            searchEmpty: !isLoading && !data?.results.length,
        }),
        [data?.results, error, isLoading, isValidating]
    );

    return memoizedValue;
}
