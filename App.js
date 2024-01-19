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
import FocusTimeHome from "./src/features/FocusTimeHome";
import { useState } from "react";
import Timer from "./src/components/Timer";

export default function App() {
  const [curSubject, setCurSubject] = useState(null);
  return (
    <SafeAreaView style={styles.container}>
      {!curSubject ? (
        <FocusTimeHome addSubject={setCurSubject} />
      ) : (
        <Timer
          focusedSubject={curSubject}
          onTimerEnd={() => {}}
          clearSubject={() => {}}
        />
      )}
      <ExpoStatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    // alignItems: "center",
    // justifyContent: "center",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
});
