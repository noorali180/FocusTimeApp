import { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import { TextInput } from "react-native-paper";
import { colors } from "../utils/colors";

function FocusTimeHome() {
  const [subject, setSubject] = useState(null);
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          label={"What would you like to focus on"}
          value={subject}
          onChangeText={setSubject}
        />
        <Text style={styles.text}>{subject}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    flex: 0.5,
    padding: 20,
    justifyContent: "top",
    backgroundColor: "red",
  },
  text: {
    color: colors.white,
  },
});

export default FocusTimeHome;
