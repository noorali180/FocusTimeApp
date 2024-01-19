import { StyleSheet, Text, View } from "react-native";
import { Countdown } from "./CountDown";
import { RoundedButton } from "./RoundedButton";
import { useState } from "react";
import { fontSizes, spacing } from "../utils/sizes";
import { colors } from "../utils/colors";
import { ProgressBar } from "react-native-paper";

function Timer({ focusedSubject, onTimerEnd, clearSubject }) {
  const [isStarted, setIsStarted] = useState(false);
  const [progress, setProgress] = useState(1);

  //// (progress) => {setProgress(progress)}

  return (
    <View style={styles.container}>
      <View style={styles.countDown}>
        <Countdown
          isPaused={!isStarted}
          onProgress={setProgress}
          onEnd={() => {}}
        />
        <View style={{ padding: spacing.xxl, alignItems: "center" }}>
          <Text style={styles.title}>Focusing on:</Text>
          <Text style={styles.titleTask}>{focusedSubject}</Text>
        </View>
      </View>
      <View style={{ paddingTop: 10 }}>
        <ProgressBar
          color={colors.secondary}
          progress={progress}
          style={{ height: spacing.sm }}
        />
      </View>
      <View style={styles.buttonWrapper}>
        {!isStarted && (
          <RoundedButton
            size={100}
            title="start"
            onPress={() => setIsStarted(!isStarted)}
          />
        )}
        {isStarted && (
          <RoundedButton
            size={100}
            title="pause"
            onPress={() => setIsStarted(!isStarted)}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  countDown: {
    flex: 0.5,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonWrapper: {
    flex: 0.2,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
  },
  title: {
    color: colors.white,
    fontSize: fontSizes.xl,
  },
  titleTask: {
    color: colors.white,
    fontSize: fontSizes.lg,
    fontWeight: "bold",
  },
});

export default Timer;
