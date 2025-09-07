import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootNavigationParamList } from "./types";
import { RouteName } from "./routeNames";
import { DetailsScreen, HomeScreen } from "@/screens";
import { stackNavScreenOptions } from "./config";

const RootStack = createNativeStackNavigator<RootNavigationParamList>();

export function RootNavigator() {
    return (
        <NavigationContainer>
            <RootStack.Navigator screenOptions={stackNavScreenOptions}>
                <RootStack.Screen
                    name={RouteName.Home}
                    component={HomeScreen}
                />
                <RootStack.Screen
                    name={RouteName.Details}
                    component={DetailsScreen}
                />
            </RootStack.Navigator>
        </NavigationContainer>
    );
}
