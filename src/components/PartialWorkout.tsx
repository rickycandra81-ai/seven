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
  return `${h.sets} ${h.sets === 1 ? 'set' : 'sets'}  ·  ${h.reps ?? 0} ${h.reps === 1 ? 'rep' : 'reps'}  ·  ${+h.vol.toFixed(2)} kg volume`;
}
function comment(m?: SessionNote) {
  return [m?.teacher && 'Coaching a friend', m?.note].filter(Boolean).join(' · ');
}
function cue(s: AppState, day: number) {
  const i = curIdx({...s, day, curId:null});
  return `${rowName(s,day,i)} · Set ${(P(s,id(day,i)).sets || 0)+1} of ${setsFor(s,day,i)}`;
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
        <Text style={styles.title}>{m?.paused?'Edit note':'Partial workout'}</Text>
        <Text style={styles.body}>Day {day} · {countDone(s,day)}/{DAYS[day-1].exs.length} exercises complete</Text>
        <Text style={styles.emphasis}>{summary(h)}</Text>
        <Pressable accessibilityRole="checkbox" accessibilityState={{checked:teacher}} accessibilityLabel="Coaching a friend"
          onPress={()=>setTeacher(!teacher)} style={[styles.button,{alignSelf:'flex-start'},teacher && styles.checked]}>
          <Text style={styles.action}>{teacher?'✓  ':'+  '}Coaching a friend</Text>
        </Pressable>
        <Text style={styles.body}>Session note (optional)</Text>
        <TextInput accessibilityLabel="Session note" value={note} onChangeText={setNote} multiline maxLength={240}
          placeholder="e.g. Helped a friend with bench press" placeholderTextColor={C.paperDim} style={styles.input}/>
        <Text style={styles.body}>{m?.paused ? 'You can resume this saved workout before Monday.' :
          `Day ${day} will be locked. Skipped exercises appear as — in Progress. Your streak stays the same. ${next && next!==day ? 'Next up is Day '+next+'.' : 'That wraps up the week.'}`}</Text>
        <Button primary label={m?.paused?'Save note':`Lock Day ${day}`} press={()=>{
          actions.savePartial(day,{teacher,note}); close();
        }}/>
        <Button label="Cancel" press={close}/>
      </ScrollView>
    </KeyboardAvoidingView>
  </Modal>;
}

function Resume({day}:{day:number}) {
  const {state:s,actions}=useStore();
  const active=activeDay(s);
  if (active && active!==day) return <Button label={`Return to Day ${active}`} press={()=>actions.goToDay(active)}/>;
  const next=nextOpenDay(s,day);
  return <>
    <Text style={styles.body}>{cue(s,day)}</Text>
    <Button primary label={`Resume Day ${day}`} press={()=>actions.resume(day)}/>
    {!!next && next!==day && <Button label={`Open Day ${next}`} press={()=>actions.goToDay(next)}/>}
  </>;
}

export function PartialControls(){
  const {state:s}=useStore();
  const [edit,setEdit]=useState(false);
  const d=s.day, m=s.partials[d];
  if(s.doneDays[d] && countDone(s,d)<DAYS[d-1].exs.length)
    return <Text style={[styles.emphasis,{color:C.load}]}>Partial workout · Locked</Text>;
  if(s.doneDays[d]) return <LSitButton key={d} day={d}/>;
  if(!logged(s,d) || countDone(s,d)===DAYS[d-1].exs.length)return null;
  if (s.timerId) return <Text style={styles.body}>Stop the set timer before saving this workout.</Text>;
  return <>
    {m?.paused && <Text style={styles.emphasis}>Partial workout · Day {d}</Text>}
    {!!comment(m) && <Text style={styles.body}>{comment(m)}</Text>}
    {m?.paused && <Resume day={d}/>}
    <Button label={m?.paused?'Edit note':'Finish partial workout'} press={()=>setEdit(true)}/>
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
    <Text style={styles.emphasis}>Day {d} · {h.partial ? (live ? (paused?'Saved':'In progress') : 'Partial workout'):'Complete'}</Text>
    <Text style={styles.body}>{new Date(h.t).toLocaleDateString('en-US')} · {DAYS[d-1].focus}</Text>
    <Text style={styles.body}>{summary(h)}</Text>
    {!!comment(h.comment) && <Text style={[styles.body,{color:C.load}]}>{comment(h.comment)}</Text>}
    {!!h.lSit?.length && <Text style={[styles.body,{color:C.accent}]}>L-sit · {h.lSit.length} bonus {h.lSit.length === 1 ? 'set' : 'sets'}</Text>}
    {expanded && h.lSit?.map((v,i)=><Text style={styles.body} key={'hold-'+i}>{levels[v.level]?.name} · {v.seconds} sec</Text>)}
    {paused && <Resume day={d}/>}
    {live && !paused && <Button label={`Return to Day ${d}`} press={()=>actions.goToDay(d)}/>}
    <Button label={expanded?'Hide set details':'Set details'} press={()=>setExpanded(!expanded)}/>
    {expanded && h.details?.map((row,i)=><View key={i}>
      <View style={{flexDirection:'row',gap:8}}>
        <Text style={[styles.emphasis,{flex:1}]}>{row.name}</Text>
        <Text style={styles.body}>{row.values.length ? `${row.values.length}/${row.planned ?? row.values.length} sets` : '—'}</Text>
      </View>
      {!!row.values.length && <Text style={styles.body}>{row.values.map(value => value.replace(/^(\d+) dtk$/, '$1 sec')).join(' · ')}</Text>}
    </View>)}
    {paused && <Button label="Edit note" press={()=>setEdit(true)}/>}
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
    {!!older.length && <Button label={show?'Hide workout history':`Workout history (${older.length})`} press={()=>setShow(!show)}/>}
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
