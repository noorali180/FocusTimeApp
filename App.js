import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { Platform, SafeAreaView, StyleSheet, StatusBar } from "react-native";
import { colors } from "./src/utils/colors";
import FocusTimeHome from "./src/features/FocusTimeHome";
import { useState } from "react";
import Timer from "./src/components/Timer";
import FocusHistory from "./src/features/FocusHistory";

export default function App() {
  const [curSubject, setCurSubject] = useState(null);
  const [history, setHistory] = useState([
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
    "test",
  ]);

  return (
    <SafeAreaView style={styles.container}>
      {!curSubject ? (
        <>
          <FocusTimeHome addSubject={setCurSubject} />
          <FocusHistory history={history} />
        </>
      ) : (
        <Timer
          focusedSubject={curSubject}
          onTimerEnd={(focusedSubject) => {
            setHistory([...history, focusedSubject]);
          }}
          clearSubject={setCurSubject}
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
