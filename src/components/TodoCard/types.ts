import { Todo } from "@/core/models";

export interface TodoCardProps {
    todo: Todo;
    onPress: () => void;
    onToggleComplete: () => void;
    onDelete: () => void;
}
