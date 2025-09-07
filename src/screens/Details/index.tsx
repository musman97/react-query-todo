import { ScreenContainer } from "@/components";
import { DetailsScreenProps } from "@/navigation";
import { JSX } from "react";
import { Text, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

export function DetailsScreen({ navigation }: DetailsScreenProps): JSX.Element {
    return (
        <ScreenContainer>
            <TouchableOpacity onPress={navigation.goBack}>
                <Ionicons name="arrow-back" size={24} />
            </TouchableOpacity>
        </ScreenContainer>
    );
}
