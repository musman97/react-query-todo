import { ScreenContainer, TodoCard } from "@/components";
import { JSX } from "react";

export function HomeScreen(): JSX.Element {
    return (
        <ScreenContainer>
            <TodoCard
                title="Sample Todo"
                description="This is a sample todo item"
                completed={false}
                onToggleComplete={() => {}}
                onDelete={() => {}}
            />
        </ScreenContainer>
    );
}
