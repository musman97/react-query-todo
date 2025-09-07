import { ApiService } from "@/core/api";
import { useMutation } from "@tanstack/react-query";

export const useAddTodoMutation = () =>
    useMutation({
        mutationFn: ({
            title,
            description,
        }: {
            title: string;
            description: string;
        }) => ApiService.addTodo(title, description),
    });
