import { StyleSheet, View, Text, ScrollView } from "react-native";
import { fontSizes } from "../utils/sizes";
import { colors } from "../utils/colors";

function FocusHistory({ history }) {
  if (!history.length) return;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Things we've focues on</Text>
      <ScrollView style={styles.historyContainer}>
        {history?.map((item, i) => (
          <Text key={i + 1} style={styles.historyItem}>
            {i + 1}) {item}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    color: colors.tertiary,
    fontSize: fontSizes.lg,
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  historyContainer: {
    // width: 200,
    borderColor: colors.white,
    borderWidth: 2,
    marginLeft: 50,
    marginRight: 50,
    marginBottom: 20,
    padding: 20,
    borderRadius: 20,
  },
  historyItem: {
    fontSize: fontSizes.md,
    color: colors.white,
    textAlign: "center",
    marginBottom: 2,
  },
});

export default FocusHistory;
