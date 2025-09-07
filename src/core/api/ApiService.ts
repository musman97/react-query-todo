import { Todo, Todos } from "../models";
import { createApiHandler } from "./common";
import { ApiEndpoints, BaseUrl, HttpMethod } from "./constants";

const apiHandler = createApiHandler({
    baseUrl: BaseUrl,
    addAuthHeader: false,
    rejectOnError: true,
});

const paginationParams = (page: number) => ({
    "pagination[page]": `${page}`,
    "pagination[pageSize]": "10",
});
const filterByCompletedParams = {
    "filters[completed][$eq]": "true",
};

export const ApiService = {
    fetchAllTodos: (page: number) =>
        apiHandler.makeApiRequest<Todos>({
            endpoint: ApiEndpoints.todos,
            method: HttpMethod.Get,
            query: { ...paginationParams(page) },
        }),
    fetchCompletedTodos: (page: number) =>
        apiHandler.makeApiRequest<Todos>({
            endpoint: ApiEndpoints.todos,
            method: HttpMethod.Get,
            query: { ...paginationParams(page), ...filterByCompletedParams },
        }),

    addTodo: (title: string, description: string) =>
        apiHandler.makeApiRequest<
            Todo,
            { data: { title: string; description: string } }
        >({
            endpoint: ApiEndpoints.todos,
            method: HttpMethod.Post,
            data: { data: { title, description } },
        }),
} as const;
