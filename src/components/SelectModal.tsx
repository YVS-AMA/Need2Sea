import React from "react";
import { Modal, Pressable, View, FlatList, TouchableOpacity } from "react-native";
import { SizableText } from "tamagui";
import {colors, globalStyles} from "@/src/constants/style";


type Option = {
    id: string;
    label: string;
    value: any;
};

type SelectModalProps = {
    visible: boolean;
    onClose: () => void;
    title: string;
    options: Option[];
    selectedValue?: Option;
    onSelect: (option: Option) => void;
    emptyMessage?: string;
};

export const SelectModal = ({
                                visible,
                                onClose,
                                title,
                                options,
                                selectedValue,
                                onSelect,
                                emptyMessage = "No options available.",
                            }: SelectModalProps) => {
    return (
        <Modal
            visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onClose}
    >
    <Pressable style={globalStyles.modalOverlay} onPress={onClose}>
    <View style={globalStyles.modalSheet}>
    <SizableText size="$6" fontWeight="700" marginBottom="$3">
        {title}
        </SizableText>
        <FlatList
    data={options}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
        <TouchableOpacity
            style={[
                globalStyles.modalOption,
            selectedValue?.id === item.id && globalStyles.modalOptionSelected,
]}
    onPress={() => {
        onSelect(item);
        onClose();
    }}
>
    <SizableText
        size="$4"
    color={selectedValue?.id === item.id ? colors.primary : colors.secondary}
    fontWeight={selectedValue?.id === item.id ? "700" : "400"}
>
    {item.label}
    </SizableText>
    </TouchableOpacity>
)}
    ListEmptyComponent={
        <SizableText size="$3" color={colors.secondary} textAlign="center">
        {emptyMessage}
        </SizableText>
}
    />
    </View>
    </Pressable>
    </Modal>
);
};
