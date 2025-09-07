import { PartialAndNullable } from "@/types";

export type Todo = PartialAndNullable<{
    id: number;
    documentId: string;
    title: string;
    description: string;
    completed: boolean;
    createdAt: string;
    updatedAt: string;
}>;

export type Todos = Todo[];
