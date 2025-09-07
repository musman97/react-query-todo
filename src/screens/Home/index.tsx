import { ScreenContainer, Spinner, TodoCard } from "@/components";
import { Todo } from "@/core/models";
import { todoQueries } from "@/core/react-query";
import { HomeScreenProps, RouteName } from "@/navigation";
import { GlobalStyles } from "@/theme";
import { useInfiniteQuery } from "@tanstack/react-query";
import { JSX } from "react";
import {
    ActivityIndicator,
    Button,
    FlatList,
    RefreshControl,
} from "react-native";

export function HomeScreen({ navigation }: HomeScreenProps): JSX.Element {
    const { data, isFetching, isFetchingNextPage, refetch } = useInfiniteQuery(
        todoQueries.list()
    );
    const todos = data?.pages.flatMap((page) => page.value?.data ?? []) ?? [];

    const onToggleCompleteTodo = (todo: Todo) => () => {};
    const onDeleteTodo = (todo: Todo) => () => {};

    return (
        <ScreenContainer>
            <FlatList
                contentContainerStyle={GlobalStyles.fg1}
                data={todos}
                keyExtractor={(todo) => todo.documentId ?? ""}
                renderItem={({ item }) => (
                    <TodoCard
                        todo={item}
                        onToggleComplete={onToggleCompleteTodo(item)}
                        onDelete={onDeleteTodo(item)}
                        onPress={() =>
                            navigation.navigate(RouteName.Details, {
                                operation: "update",
                                todo: item,
                            })
                        }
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

            <Button
                title="Add Todo"
                onPress={() =>
                    navigation.navigate(RouteName.Details, {
                        operation: "create",
                    })
                }
            />

            <Spinner visible={isFetching} />
        </ScreenContainer>
    );
}
