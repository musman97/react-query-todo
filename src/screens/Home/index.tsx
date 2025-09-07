import { ScreenContainer, Spinner, TodoCard } from "@/components";
import { Todo } from "@/core/models";
import { todoQueries } from "@/core/react-query";
import { HomeScreenProps, RouteName } from "@/navigation";
import { GlobalStyles } from "@/theme";
import { useInfiniteQuery } from "@tanstack/react-query";
import { JSX, useEffect } from "react";
import {
    ActivityIndicator,
    Button,
    FlatList,
    RefreshControl,
} from "react-native";

export function HomeScreen({ navigation }: HomeScreenProps): JSX.Element {
    const {
        data,
        isPending,
        isRefetching,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
        refetch,
    } = useInfiniteQuery(todoQueries.list());
    const todos = data?.pages.flatMap((page) => page.value?.data ?? []) ?? [];

    const onToggleCompleteTodo = (todo: Todo) => () => {};
    const onDeleteTodo = (todo: Todo) => () => {};
    const onEndReached = () => {
        if (hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    };

    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            refetch();
        });

        return unsubscribe;
    }, [navigation, refetch]);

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
                        refreshing={isRefetching}
                        onRefresh={refetch}
                    />
                }
                ListFooterComponent={
                    isFetchingNextPage ? (
                        <ActivityIndicator color="#000" size="large" />
                    ) : null
                }
                onEndReachedThreshold={0.5}
                onEndReached={onEndReached}
            />

            <Button
                title="Add Todo"
                onPress={() =>
                    navigation.navigate(RouteName.Details, {
                        operation: "create",
                    })
                }
            />

            <Spinner visible={isPending} />
        </ScreenContainer>
    );
}
