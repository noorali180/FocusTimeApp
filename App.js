import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import {
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  StatusBar,
} from "react-native";
import { colors } from "./src/utils/colors";
import { TextInput } from "react-native-paper";
import FocusTimeHome from "./src/components/FocusTimeHome";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <FocusTimeHome />
      <ExpoStatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.blue,
    // alignItems: "center",
    // justifyContent: "center",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  text: {
    fontSize: 30,
    color: colors.white,
  },
});
