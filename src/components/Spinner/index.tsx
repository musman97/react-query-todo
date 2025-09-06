import { GlobalStyles } from "@/theme";
import React from "react";
import { ActivityIndicator, Modal, View } from "react-native";
import { SpinnerProps } from "./types";
import { styles } from "./styles";

export function Spinner(props: SpinnerProps) {
    return (
        <Modal style={GlobalStyles.f1} transparent visible={props.visible}>
            <View style={styles.container}>
                <ActivityIndicator color="#fff" size="large" />
            </View>
        </Modal>
    );
}

export * from "./types";
