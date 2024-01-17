import { View, StyleSheet } from "react-native";
import { TextInput } from "react-native-paper";

function FocusTimeHome() {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput label={"What would you like to focus on"} />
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
});

export default FocusTimeHome;
