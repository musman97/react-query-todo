export interface TodoCardProps {
    title: string;
    description?: string;
    completed: boolean;
    onToggleComplete: () => void;
    onDelete: () => void;
}
