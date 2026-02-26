import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'selected_ship_type_id';

export async function getSelectedShipTypeId(): Promise<string | null> {
    return await AsyncStorage.getItem(KEY);
}

export async function setSelectedShipTypeId(id: string): Promise<void> {
    await AsyncStorage.setItem(KEY, id);
}
