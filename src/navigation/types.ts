import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RouteName } from "./routeNames";

export type TodoOperation = "create" | "update";

export type RootNavigationParamList = {
    [RouteName.Home]: undefined;
    [RouteName.Details]: { operation: TodoOperation };
};

export type HomeScreenProps = NativeStackScreenProps<
    RootNavigationParamList,
    RouteName.Home
>;

export type DetailsScreenProps = NativeStackScreenProps<
    RootNavigationParamList,
    RouteName.Details
>;
