import { Todo } from "@/core/models";

export interface TodoCardProps {
    todo: Todo;
    onToggleComplete: () => void;
    onDelete: () => void;
}
