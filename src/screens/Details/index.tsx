import { ScreenContainer, Spinner } from "@/components";
import { DetailsScreenProps } from "@/navigation";
import Ionicons from "@expo/vector-icons/Ionicons";
import { JSX, useState } from "react";
import { Button, TextInput, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { useAddTodoMutation } from "@/core/react-query";
import { dismissKeyboard } from "@/utils";

export function DetailsScreen({
    navigation,
    route,
}: DetailsScreenProps): JSX.Element {
    const { todo } = route?.params ?? {};

    const { isPending, mutate } = useAddTodoMutation();

    const [title, setTitle] = useState(() => todo?.title ?? "");
    const [description, setDescription] = useState(
        () => todo?.description ?? ""
    );

    const onTitleTextChanged = (text: string) => setTitle(text);
    const onDescriptionTextChanged = (text: string) => setDescription(text);
    const onTodoSaved = () => {
        dismissKeyboard();
        mutate(
            { title, description },
            { onSuccess: () => navigation.goBack() }
        );
    };

    return (
        <ScreenContainer>
            <TouchableOpacity onPress={navigation.goBack}>
                <Ionicons name="arrow-back" size={24} />
            </TouchableOpacity>

            <TextInput
                value={title}
                placeholder="Title"
                style={styles.input}
                onChangeText={onTitleTextChanged}
            />

            <TextInput
                value={description}
                placeholder="Description"
                style={[styles.input, styles.descriptionInput]}
                onChangeText={onDescriptionTextChanged}
                multiline
            />

            <Button title="Save" onPress={onTodoSaved} />

            <Spinner visible={isPending} />
        </ScreenContainer>
    );
}
