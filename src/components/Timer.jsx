import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Vibration,
  TouchableOpacity,
} from "react-native";
import { useKeepAwake } from "expo-keep-awake";
import { ProgressBar, TextInput } from "react-native-paper";

import { colors } from "../utils/colors";
import { fontSizes, spacing } from "../utils/sizes";

import { Countdown } from "./CountDown";
import { RoundedButton } from "./RoundedButton";

const ONE_SECOND_IN_MS = 1000;

const PATTERN = [
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
];

function Timer({ focusedSubject, onTimerEnd, clearSubject }) {
  useKeepAwake();

  const [isStarted, setIsStarted] = useState(false);
  const [progress, setProgress] = useState(1);
  const [minutes, setMinutes] = useState();

  //// (progress) => {setProgress(progress)}

  const onEnd = (reset) => {
    Vibration.vibrate(PATTERN);
    setIsStarted(false);
    setProgress(1);
    reset();
    onTimerEnd(focusedSubject);
    clearSubject(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.countDown}>
        <Countdown
          minutes={minutes}
          isPaused={!isStarted}
          onProgress={setProgress}
          onEnd={onEnd}
        />
        <View style={{ padding: spacing.xxl, alignItems: "center" }}>
          <Text style={styles.title}>Focusing on:</Text>
          <Text style={styles.titleTask}>{focusedSubject}</Text>
        </View>
      </View>
      <View style={{ paddingBottom: 5, paddingTop: 10 }}>
        <ProgressBar
          color={colors.secondary}
          progress={progress}
          style={{ height: spacing.sm }}
        />
      </View>
      <View style={styles.timerControlsWrapper}>
        <View style={styles.timerControlButtons}>
          <RoundedButton
            size={70}
            title={10}
            onPress={!isStarted ? () => setMinutes(10) : null}
          />
          <RoundedButton
            size={70}
            title={20}
            onPress={!isStarted ? () => setMinutes(20) : null}
          />
          <RoundedButton
            size={70}
            title={30}
            onPress={!isStarted ? () => setMinutes(30) : null}
          />
        </View>
        <View style={styles.timeInputWrapper}>
          <Text
            style={{
              backgroundColor: colors.primary,
              color: colors.white,
              fontSize: 16,
              paddingBottom: 5,
            }}
          >
            Enter time you want to focus (max 60):
          </Text>
          <TextInput
            // value={minutes}
            disabled={isStarted}
            onChangeText={(value) => {
              const cusTime = parseInt(value);

              if (!cusTime || cusTime > 60) return;

              setMinutes(cusTime);
            }}
          />
        </View>
      </View>
      <View style={styles.startButtonWrapper}>
        <RoundedButton
          size={100}
          title={!isStarted ? "start" : "pause"}
          onPress={() => setIsStarted(!isStarted)}
        />
      </View>
      <View style={styles.backButtonWrapper}>
        <TouchableOpacity
          onPress={() => {
            clearSubject(null);
          }}
        >
          <View style={styles.backButton}>
            <Text style={styles.backButtonText}>&larr;</Text>
            <Text style={styles.backButtonText}>Back...</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
  },
  countDown: {
    flex: 0.5,
    justifyContent: "center",
    alignItems: "center",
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
  timerControlsWrapper: {
    flex: 0.35,
    padding: 30,
    paddingTop: 0,
  },
  timeInputWrapper: {
    backgroundColor: colors.white,
  },
  timerControlButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 15,
  },
  startButtonWrapper: {
    flex: 0.2,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "top",
    padding: 10,
  },
  backButtonWrapper: {
    flex: 0.1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 25,
  },
  backButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  backButtonText: {
    fontSize: 25,
    color: colors.tertiary,
  },
});

export default Timer;
