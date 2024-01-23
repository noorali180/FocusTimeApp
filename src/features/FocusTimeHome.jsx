import { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import { TextInput } from "react-native-paper";
import { colors } from "../utils/colors";
import { RoundedButton } from "../components/RoundedButton";
import { spacing } from "../utils/sizes";

function FocusTimeHome({ addSubject }) {
  const [subject, setSubject] = useState(null);

  function handleSubmit() {
    addSubject(subject);
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          label={"What would you like to focus on"}
          value={subject}
          onChangeText={setSubject}
        />
        <View style={styles.button}>
          <RoundedButton size={50} title={"+"} onPress={handleSubmit} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    padding: spacing.md,
    paddingTop: spacing.xxl,
    justifyContent: "top",
    alignItems: "center",
    flexDirection: "row",
  },
  textInput: {
    flex: 1,
    marginRight: spacing.sm,
    backgroundColor: colors.inputBg,
  },
  button: {
    justifyContent: "center",
  },
});

export default FocusTimeHome;
