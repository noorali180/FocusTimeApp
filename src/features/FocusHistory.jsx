import { StyleSheet, View, Text, ScrollView } from "react-native";
import { fontSizes, spacing } from "../utils/sizes";
import { colors } from "../utils/colors";

function FocusHistory({ history }) {
  if (!history.length)
    return (
      <Text style={styles.title}>We have'nt focused on anything yet :(</Text>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Things we've focues on</Text>
      <ScrollView style={styles.historyContainer}>
        {history?.map((item, i) => (
          <Text
            key={i + 1}
            style={[
              styles.historyItem,
              i === history.length - 1 ? styles.historyItemLastChild : null,
            ]}
          >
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
    fontWeight: "bold",
    textAlign: "center",
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  historyContainer: {
    borderColor: colors.tertiary,
    borderWidth: 2,
    marginLeft: spacing.xxl,
    marginRight: spacing.xxl,
    marginBottom: spacing.xl,
    padding: spacing.md,
    borderRadius: 15,
  },
  historyItem: {
    fontSize: fontSizes.md,
    color: colors.white,
    textAlign: "center",
    marginBottom: 8,

    letterSpacing: 0.8,
  },
  historyItemLastChild: {
    marginBottom: 50,
  },
});

export default FocusHistory;
