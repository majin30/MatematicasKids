import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY_CHILD_ID = "mk.childId";

export async function getChildId() {
  return AsyncStorage.getItem(KEY_CHILD_ID);
}

export async function setChildId(id) {
  await AsyncStorage.setItem(KEY_CHILD_ID, id);
}

export async function clearChildId() {
  await AsyncStorage.removeItem(KEY_CHILD_ID);
}
