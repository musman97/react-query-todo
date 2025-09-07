import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RouteName } from "./routeNames";
import { Todo } from "@/core/models";

export type TodoOperation = "create" | "update";

export type RootNavigationParamList = {
    [RouteName.Home]: undefined;
    [RouteName.Details]: { operation: TodoOperation; todo?: Todo };
};

export type HomeScreenProps = NativeStackScreenProps<
    RootNavigationParamList,
    RouteName.Home
>;

export type DetailsScreenProps = NativeStackScreenProps<
    RootNavigationParamList,
    RouteName.Details
>;
