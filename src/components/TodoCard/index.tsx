import { JSX } from "react";
import { TodoCardProps } from "./types";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export function TodoCard({
    todo: { title, description, completed },
    onPress,
    onToggleComplete,
    onDelete,
}: TodoCardProps): JSX.Element {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <Text style={styles.titleText}>{title}</Text>
            {!!description && (
                <Text style={styles.descriptionText}>{description}</Text>
            )}

            <View style={styles.buttonsContainer}>
                <TouchableOpacity onPress={onToggleComplete}>
                    {completed ? (
                        <MaterialIcons
                            name="radio-button-checked"
                            color="green"
                            size={24}
                        />
                    ) : (
                        <MaterialIcons
                            name="radio-button-unchecked"
                            color="gray"
                            size={24}
                        />
                    )}
                </TouchableOpacity>
                <TouchableOpacity onPress={onDelete}>
                    <AntDesign name="delete" size={24} color="red" />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
}

export * from "./types";
