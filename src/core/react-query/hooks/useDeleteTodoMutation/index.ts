import { ApiService } from "@/core/api";
import { useMutation } from "@tanstack/react-query";
import { Todo } from "@/core/models";

export const useDeleteTodoMutation = () =>
    useMutation({
        mutationFn: ({ id }: { id: Todo["id"] }) => ApiService.deleteTodo(id),
    });
