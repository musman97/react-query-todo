import { GlobalStyles } from "@/theme";
import { JSX, PropsWithChildren } from "react";
import { View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function ScreenContainer({ children }: PropsWithChildren): JSX.Element {
    const insets = useSafeAreaInsets();

    const combinedStyle = [
        GlobalStyles.f1,
        {
            paddingTop: insets.top,
            paddingLeft: insets.left + 20,
            paddingRight: insets.right + 20,
            paddingBottom: insets.bottom,
        } satisfies ViewStyle,
    ];

    return <View style={combinedStyle}>{children}</View>;
}
