import { LSitButton } from './LSit';
import { levels } from '../lsit';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { DAYS } from '../data';
import { countDone, curIdx, id, nextOpenDay, P, rowName, setsFor } from '../logic';
import { logged, sessionData } from '../sessions';
import { useStore } from '../store';
import { COLORS as C, FONT as F } from '../theme';
import { AppState, HistEntry, SessionNote } from '../types';

function Button({ label, press, primary = false }: {label: string; press: () => void; primary?: boolean}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={press}
    style={({ pressed }) => [styles.button, primary && styles.primary, pressed && { opacity: .72 }]}>
    <Text style={[styles.action, primary && {color:C.accentInk}]}>{label}</Text>
  </Pressable>;
}
function summary(h: HistEntry) {
  return `${h.sets} set  ·  ${h.reps ?? 0} repetisi  ·  ${+h.vol.toFixed(2)} kg volume`;
}
function comment(m?: SessionNote) {
  return [m?.teacher && 'Ngajar teman', m?.note].filter(Boolean).join(' · ');
}
function cue(s: AppState, day: number) {
  const i = curIdx({...s, day, curId:null});
  return `${rowName(s,day,i)} · Set ${(P(s,id(day,i)).sets || 0)+1} dari ${setsFor(s,day,i)}`;
}
function activeDay(s: AppState) {
  if (s.timerId) return Number(s.timerId.split('-')[0]);
  return DAYS.findIndex((_,i) => !s.doneDays[i+1] && !s.partials[i+1]?.paused && logged(s,i+1)) + 1;
}

function Editor({day, close}: {day:number; close:()=>void}) {
  const {state:s,actions} = useStore();
  const m=s.partials[day];
  const [teacher,setTeacher]=useState(!!m?.teacher);
  const [note,setNote]=useState(m?.note || '');
  const next=nextOpenDay(s,day);
  const h=sessionData(s,day,Date.now(),true).entry;
  return <Modal transparent animationType="slide" visible onRequestClose={close}>
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.overlay}>
      <ScrollView keyboardShouldPersistTaps="handled" style={styles.sheet} contentContainerStyle={styles.sheetBody}>
        <Text style={styles.title}>{m?.paused?'Edit catatan':'Selesai sebagian'}</Text>
        <Text style={styles.body}>Hari {day} · {countDone(s,day)}/{DAYS[day-1].exs.length} gerakan selesai</Text>
        <Text style={styles.emphasis}>{summary(h)}</Text>
        <Pressable accessibilityRole="checkbox" accessibilityState={{checked:teacher}} accessibilityLabel="Ngajar teman"
          onPress={()=>setTeacher(!teacher)} style={[styles.button,{alignSelf:'flex-start'},teacher && styles.checked]}>
          <Text style={styles.action}>{teacher?'✓  ':'+  '}Ngajar teman</Text>
        </Pressable>
        <Text style={styles.body}>Catatan sesi (opsional)</Text>
        <TextInput accessibilityLabel="Catatan sesi" value={note} onChangeText={setNote} multiline maxLength={240}
          placeholder="Misalnya, lanjut Jumat setelah kelas" placeholderTextColor={C.paperDim} style={styles.input}/>
        <Text style={styles.body}>{m?.paused ? 'Sesi lama ini masih bisa dilanjutkan sebelum Senin.' :
          `Hari ${day} akan dikunci. Gerakan yang dilewati ditandai — di Progress. Streak tetap. ${next && next!==day ? 'Berikutnya Hari '+next+'.' : 'Minggu ini selesai.'}`}</Text>
        <Button primary label={m?.paused?'Simpan catatan':`Kunci Hari ${day}`} press={()=>{
          actions.savePartial(day,{teacher,note}); close();
        }}/>
        <Button label="Batal" press={close}/>
      </ScrollView>
    </KeyboardAvoidingView>
  </Modal>;
}

function Resume({day}:{day:number}) {
  const {state:s,actions}=useStore();
  const active=activeDay(s);
  if (active && active!==day) return <Button label={`Kembali ke Hari ${active} yang aktif`} press={()=>actions.goToDay(active)}/>;
  const next=nextOpenDay(s,day);
  return <>
    <Text style={styles.body}>{cue(s,day)}</Text>
    <Button primary label={`Lanjut Hari ${day}`} press={()=>actions.resume(day)}/>
    {!!next && next!==day && <Button label={`Buka Hari ${next}`} press={()=>actions.goToDay(next)}/>}
  </>;
}

export function PartialControls(){
  const {state:s}=useStore();
  const [edit,setEdit]=useState(false);
  const d=s.day, m=s.partials[d];
  if(s.doneDays[d] && countDone(s,d)<DAYS[d-1].exs.length)
    return <Text style={[styles.emphasis,{color:C.load}]}>Selesai sebagian · Terkunci</Text>;
  if(s.doneDays[d]) return <LSitButton key={d} day={d}/>;
  if(!logged(s,d) || countDone(s,d)===DAYS[d-1].exs.length)return null;
  if (s.timerId) return <Text style={styles.body}>Hentikan timer set sebelum menyimpan sesi.</Text>;
  return <>
    {m?.paused && <Text style={styles.emphasis}>Sebagian · Hari {d}</Text>}
    {!!comment(m) && <Text style={styles.body}>{comment(m)}</Text>}
    {m?.paused && <Resume day={d}/>}
    <Button label={m?.paused?'Edit catatan':'Tutup hari sebagian'} press={()=>setEdit(true)}/>
    {edit && <Editor day={d} close={()=>setEdit(false)}/>}
  </>;
}

function HistoryRow({h,live}:{h:HistEntry; live:boolean}){
  const {state:s,actions}=useStore();
  const [expanded,setExpanded]=useState(false);
  const [edit,setEdit]=useState(false);
  const d=h.day;
  const paused=live && s.partials[d]?.paused;
  return <View style={styles.card}>
    <Text style={styles.emphasis}>Hari {d} · {h.partial ? (live ? (paused?'Tersimpan':'Aktif') : 'Selesai sebagian'):'Selesai'}</Text>
    <Text style={styles.body}>{new Date(h.t).toLocaleDateString('id-ID')} · {DAYS[d-1].focus}</Text>
    <Text style={styles.body}>{summary(h)}</Text>
    {!!comment(h.comment) && <Text style={[styles.body,{color:C.load}]}>{comment(h.comment)}</Text>}
    {!!h.lSit?.length && <Text style={[styles.body,{color:C.accent}]}>L-sit · {h.lSit.length} set tambahan</Text>}
    {expanded && h.lSit?.map((v,i)=><Text style={styles.body} key={'hold-'+i}>{levels[v.level]?.name} · {v.seconds} dtk</Text>)}
    {paused && <Resume day={d}/>}
    {live && !paused && <Button label={`Kembali ke Hari ${d}`} press={()=>actions.goToDay(d)}/>}
    <Button label={expanded?'Tutup rincian':'Rincian set'} press={()=>setExpanded(!expanded)}/>
    {expanded && h.details?.map((row,i)=><View key={i}>
      <View style={{flexDirection:'row',gap:8}}>
        <Text style={[styles.emphasis,{flex:1}]}>{row.name}</Text>
        <Text style={styles.body}>{row.values.length ? `${row.values.length}/${row.planned ?? row.values.length} set` : '—'}</Text>
      </View>
      {!!row.values.length && <Text style={styles.body}>{row.values.join(' · ')}</Text>}
    </View>)}
    {paused && <Button label="Edit catatan" press={()=>setEdit(true)}/>}
    {edit && paused && <Editor day={d} close={()=>setEdit(false)}/>}
  </View>;
}

export function SessionHistory({history}:{history:HistEntry[]}){
  const {state}=useStore();
  const [show,setShow]=useState(false);
  const rows=history.filter(h=>h.partial||h.comment||h.lSit?.length).reverse();
  const live=(h:HistEntry)=>!!h.partial && state.partials[h.day]?.t===h.t;
  const current=(h:HistEntry)=>live(h)|| ((h.partial || !!h.lSit?.length) && h.t >= (state.weekStart ?? Infinity));
  const older=rows.filter(h=>!current(h));
  return <>
    {rows.filter(current).map(h=><HistoryRow key={h.t+"-"+h.day} h={h} live={live(h)}/>)}
    {!!older.length && <Button label={show?'Tutup riwayat sesi':`Riwayat sesi tersimpan (${older.length})`} press={()=>setShow(!show)}/>}
    {show && older.map(h=><HistoryRow key={h.t+'-'+h.day} h={h} live={false}/>)}
  </>;
}

const styles=StyleSheet.create({
  button:{minHeight:46,padding:11,borderRadius:11,backgroundColor:C.inner,justifyContent:'center',alignItems:'center',borderWidth:1,borderColor:C.hairlineStrong},
  primary:{backgroundColor:C.accent,borderColor:C.accent},
  checked:{backgroundColor:C.accentSoft,borderColor:C.accent},
  action:{color:C.accent,fontFamily:F.body600,fontSize:16,textAlign:'center'},
  overlay:{flex:1,backgroundColor:'rgba(0,0,0,.66)',justifyContent:'flex-end'},
  sheet:{backgroundColor:C.card,borderTopLeftRadius:20,borderTopRightRadius:20,flexGrow:0,maxHeight:'94%'},
  sheetBody:{padding:18,paddingBottom:34,gap:12},
  card:{padding:16,borderRadius:16,gap:10,backgroundColor:C.card},
  title:{color:C.paper,fontFamily:F.condensed800,fontSize:32},
  emphasis:{color:C.paper,fontFamily:F.body600,fontSize:17},
  body:{color:'#BEC5CE',fontFamily:F.body500,fontSize:15,lineHeight:21},
  input:{color:C.paper,fontFamily:F.body400,padding:12,fontSize:16,minHeight:76,textAlignVertical:'top',backgroundColor:C.ink,borderWidth:1,borderColor:C.hairlineStrong,borderRadius:10},
});
