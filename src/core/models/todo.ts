import { PartialAndNullable } from "@/types";

export type Todo = PartialAndNullable<{
    id: number;
    title: string;
    description: string;
    completed: boolean;
}>;

export type Todos = Todo[];
