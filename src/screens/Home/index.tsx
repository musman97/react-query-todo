import { ScreenContainer, Spinner, TodoCard } from "@/components";
import { Todo } from "@/core/models";
import { todoQueries } from "@/core/react-query";
import { useInfiniteQuery } from "@tanstack/react-query";
import { JSX } from "react";
import { ActivityIndicator, FlatList, RefreshControl } from "react-native";

export function HomeScreen(): JSX.Element {
    const { data, isFetching, isFetchingNextPage, refetch } = useInfiniteQuery(
        todoQueries.list()
    );
    const todos = data?.pages.flatMap((page) => page.value?.data ?? []) ?? [];

    const onToggleCompleteTodo = (todo: Todo) => () => {};
    const onDeleteTodo = (todo: Todo) => () => {};

    return (
        <ScreenContainer>
            <FlatList
                data={todos}
                keyExtractor={(todo) => todo.documentId ?? ""}
                renderItem={({ item }) => (
                    <TodoCard
                        todo={item}
                        onToggleComplete={onToggleCompleteTodo(item)}
                        onDelete={onDeleteTodo(item)}
                    />
                )}
                refreshControl={
                    <RefreshControl
                        refreshing={isFetching}
                        onRefresh={refetch}
                    />
                }
                ListFooterComponent={
                    isFetchingNextPage ? (
                        <ActivityIndicator color="#000" size="large" />
                    ) : null
                }
            />

            <Spinner visible={isFetching} />
        </ScreenContainer>
    );
}
