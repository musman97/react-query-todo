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
    updateTodo: (todo: Todo) => (
        console.log({
            data: {
                title: todo.title,
                description: todo.description,
                completed: todo.completed,
            },
        }),
        apiHandler.makeApiRequest<Todo, { data: Todo }>({
            endpoint: `${ApiEndpoints.todos}/${todo.documentId}`,
            method: HttpMethod.Put,
            data: {
                data: {
                    title: todo.title,
                    description: todo.description,
                    completed: todo.completed,
                },
            },
        })
    ),
    deleteTodo: (id: Todo["documentId"]) =>
        apiHandler.makeApiRequest<Todo>({
            endpoint: `${ApiEndpoints.todos}/${id}`,
            method: HttpMethod.Delete,
        }),
} as const;
