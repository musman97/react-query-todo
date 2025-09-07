import { ApiService } from "@/core/api";
import { useMutation } from "@tanstack/react-query";
import { Todo } from "@/core/models";

export const useUpdateTodoMutation = () =>
    useMutation({
        mutationFn: (todo: Todo) => ApiService.updateTodo(todo),
    });
