import { Todo, Todos } from "../models";
import { createApiHandler } from "./common";
import { ApiEndpoints, BaseUrl, HttpMethod } from "./constants";

const apiHandler = createApiHandler({
    baseUrl: BaseUrl,
    addAuthHeader: false,
    rejectOnError: true,
});

const paginationParams = (page: number) => ({
    page: `${page}`,
    limit: "10",
});
const filterByCompletedParams = {};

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
        apiHandler.makeApiRequest<Todo, { title: string; description: string }>(
            {
                endpoint: ApiEndpoints.todos,
                method: HttpMethod.Post,
                data: { title, description },
            }
        ),
    updateTodo: (todo: Todo) =>
        apiHandler.makeApiRequest<Todo, Todo>({
            endpoint: `${ApiEndpoints.todos}/${todo.id}`,
            method: HttpMethod.Patch,
            data: todo,
        }),
    deleteTodo: (id: Todo["id"]) =>
        apiHandler.makeApiRequest<Todo>({
            endpoint: `${ApiEndpoints.todos}/${id}`,
            method: HttpMethod.Delete,
        }),
} as const;
