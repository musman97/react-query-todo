import { ApiService } from "@/core/api";
import { infiniteQueryOptions } from "@tanstack/react-query";

export const todoQueries = {
    all: () => ["todos"],
    list: () =>
        infiniteQueryOptions({
            queryKey: [...todoQueries.all()],
            queryFn: ({ pageParam }) =>
                ApiService.fetchAllTodos(pageParam ?? 1),
            staleTime: 0,
            initialPageParam: 1,
            getNextPageParam: (lastPage) => {
                const { page = 1, pageCount = 1 } =
                    lastPage.value?.meta?.pagination ?? {};
                return page < pageCount ? page + 1 : undefined;
            },
        }),
    completed: () =>
        infiniteQueryOptions({
            queryKey: [...todoQueries.all(), "completed"],
            queryFn: ({ pageParam }) =>
                ApiService.fetchCompletedTodos(pageParam ?? 1),
            staleTime: 0,
            getNextPageParam: (lastPage) => {
                const { page = 1, pageCount = 1 } =
                    lastPage.value?.meta?.pagination ?? {};
                return page < pageCount ? page + 1 : undefined;
            },
            initialPageParam: 1,
        }),
};
