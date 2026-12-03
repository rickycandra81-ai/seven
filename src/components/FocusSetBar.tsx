import React from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import { DAYS } from '../data';
import { busyOther, doneOf, id, P, setsFor, viewOnly } from '../logic';
import { restDone, restRemaining, useStore } from '../store';
import { COLORS, FONT, fmtTime } from '../theme';

export function FocusSetBar({ day, idx }: { day: number; idx: number }) {
  const { state, actions } = useStore();
  const exercise = DAYS[day - 1].exs[idx];
  if (exercise.k === 'hold' || viewOnly(state, day) || doneOf(state, day, idx)) return null;

  const key = id(day, idx);
  const logged = P(state, key).sets || 0;
  const target = setsFor(state, day, idx);
  const hasRest = state.restId === key;
  const resting = hasRest && !restDone(state);
  const disabled = resting || (logged === 0 && busyOther(state, day, idx));
  const label = disabled && !resting ? 'Finish active exercise first' : `Log set ${logged + 1}`;

  return (
    <View style={styles.bar}>
      <View style={styles.status}>
        <Text style={styles.label}>{hasRest ? (state.restBetween ? 'Next exercise' : 'Rest') : 'Set'}</Text>
        <Text style={styles.value} accessibilityLiveRegion={hasRest && !resting ? 'polite' : 'none'}>
          {hasRest ? (resting ? fmtTime(restRemaining(state)) : 'Ready') : `${logged + 1} of ${target}`}
        </Text>
      </View>
      <Pressable
        testID="focus-log-set"
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={() => {
          actions.tapSet(key, logged);
          Keyboard.dismiss();
        }}
        style={({ pressed }) => [styles.action, disabled && styles.disabled, pressed && styles.pressed]}
      >
        <Text style={[styles.buttonText, disabled && styles.disabledText]}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: COLORS.ink,
    borderTopWidth: 1,
    borderTopColor: COLORS.hairlineStrong,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  status: { minWidth: 62, flexShrink: 1 },
  label: { color: COLORS.paperDim, fontFamily: FONT.body500, fontSize: 13 },
  value: { color: COLORS.paper, fontFamily: FONT.condensed700, fontSize: 23, fontVariant: ['tabular-nums'] },
  action: {
    flex: 1,
    minHeight: 48,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accent,
  },
  disabled: { backgroundColor: COLORS.inner },
  pressed: { opacity: 0.82 },
  buttonText: { color: COLORS.accentInk, textAlign: 'center', fontFamily: FONT.body600, fontSize: 17 },
  disabledText: { color: COLORS.paperDim },
});
