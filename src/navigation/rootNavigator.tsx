import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootNavigationParamList } from "./types";
import { RouteNames } from "./routeNames";
import { DetailsScreen, HomeScreen } from "@/screens";

const RootStack = createNativeStackNavigator<RootNavigationParamList>();

export function RootNavigator() {
    return (
        <NavigationContainer>
            <RootStack.Navigator>
                <RootStack.Screen
                    name={RouteNames.Home}
                    component={HomeScreen}
                />
                <RootStack.Screen
                    name={RouteNames.Details}
                    component={DetailsScreen}
                />
            </RootStack.Navigator>
        </NavigationContainer>
    );
}
