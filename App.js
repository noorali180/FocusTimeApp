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
import { useState } from "react";

export default function App() {
  const [curSubject, setCurSubject] = useState(null);
  return (
    <SafeAreaView style={styles.container}>
      {!curSubject ? (
        <FocusTimeHome addSubject={setCurSubject} />
      ) : (
        <View>
          <Text>I am going to render the focus for "{curSubject}" </Text>
        </View>
      )}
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
