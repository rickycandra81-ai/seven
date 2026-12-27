import { LSitButton } from './LSit';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DAYS } from '../data';
import { COLORS, FONT } from '../theme';

export function CelebrateOverlay({
  day,
  nextDay,
  total,
  onDismiss,
}: {
  day: number;
  nextDay: number | null; // the next day still open this week; null once all seven are done
  total: number;
  onDismiss: () => void;
}) {
  return (
    <View style={styles.wrap}>
      <View style={styles.disc} />
      <Text style={styles.big}>{`DAY ${day}\nLOGGED`}</Text>
      <Text style={styles.focus}>{`${DAYS[day - 1].focus} · ${total} OF ${total}`}</Text>
      <Text style={styles.note}>Sesi utama sudah tercatat. Kamu bisa latihan L-sit atau langsung selesai.</Text>
      <View style={{width:'100%',maxWidth:340,gap:10,marginTop:22}}>
        <LSitButton day={day} onDone={onDismiss}/>
        <Pressable accessibilityRole="button" onPress={onDismiss} style={{minHeight:48,justifyContent:'center',alignItems:'center'}}>
          <Text style={styles.hint}>{nextDay ? `Selesai · lanjut Hari ${nextDay}` : 'Selesai minggu ini'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(11,13,16,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
    zIndex: 80,
  },
  disc: { width: 58, height: 58, borderRadius: 29, backgroundColor: COLORS.accent },
  big: { fontFamily: FONT.condensed800, fontSize: 52, lineHeight: 47, color: COLORS.paper, marginTop: 30, textAlign: 'center' },
  focus: { fontFamily: FONT.condensed700, fontSize: 11, letterSpacing: 2.4, color: COLORS.paperDim, marginTop: 16 },
  note: { fontFamily: FONT.body400, fontSize: 14, lineHeight: 21, color: COLORS.paper, marginTop: 16, textAlign: 'center', maxWidth: 230 },
  hint: { fontFamily: FONT.condensed600, fontSize: 18, color: COLORS.paper },
});
