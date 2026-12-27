import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { completedSession, levels, supports } from '../lsit';
import { useStore } from '../store';
import { COLORS as C, FONT as F, fmtTime } from '../theme';

export function LSitPose({level}:{level:number}) {
  const tuck='M84 92 L125 60 L135 106 L148 107';
  const straight='M84 92 L136 92 L188 92 L191 81';
  const leg=[tuck,straight,'M84 92 L135 104 L185 116 L189 105',straight][level];
  return <View accessible accessibilityLabel={levels[level].name} style={styles.pose}>
    <Svg viewBox="0 0 240 150" height="100%" width="100%">
      <Path d="M25 134 H215" stroke={C.paperDim} strokeWidth={1}/>
      {[68,99].map(x=><React.Fragment key={x}>
        <Rect x={x-14} y={121} width={28} height={6} rx={2} fill={C.paperDim}/>
        {[-16,8].map(dx=><Rect key={dx} x={x+dx} y={115} width={8} height={18} rx={2} fill={C.load}/>)}
      </React.Fragment>)}
      <Path d="M84 46 L99 121" stroke="#778491" strokeWidth={9} strokeLinecap="round"/>
      <Path d={level===1?tuck:leg} transform="translate(4 -5)" stroke={C.accentFaint} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <Path d={leg} stroke={C.accent} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <Path d="M84 92 L81 46" stroke={C.paper} strokeLinecap="round" strokeWidth={19}/>
      <Circle cx={85} cy={23} r={12} fill={C.paper}/>
      <Path d="M79 46 L68 121" stroke="#A7B8C9" strokeWidth={10} strokeLinecap="round"/>
    </Svg>
  </View>;
}

function Action({label,onPress,primary=false}:{label:string;onPress:()=>void;primary?:boolean}){
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
    style={({pressed})=>[styles.button,primary && styles.primary,pressed && {opacity:.72}]}>
    <Text style={[styles.action,primary && {color:C.accentInk}]}>{label}</Text>
  </Pressable>;
}

export function LSitButton({day,onDone}:{day:number;onDone?:()=>void}){
  const {state:s,actions}=useStore();
  const h=completedSession(s,day);
  const [open,setOpen]=useState(false);
  const [level,setLevel]=useState(0);
  const [start,setStart]=useState<number|null>(null);
  const [now,setNow]=useState(0);
  useEffect(()=>{
    if(start===null) return;
    const handle=setInterval(()=>setNow(Date.now()),200);
    return ()=>clearInterval(handle);
  },[start]);
  if(!h || s.timerId) return null;
  const running=start!==null;
  const elapsed=running ? Math.floor((now-start)/1000) : 0;
  const sets=h.lSit ?? [];
  const current=levels[level];
  const best=s.holdBest[current.name];
  const close=()=>{ if(!running){setOpen(false);onDone?.();} };
  function toggle(){
    const at=Date.now();
    if(start===null){setNow(at);setStart(at+5000);return;}
    const seconds=Math.floor((at-start)/1000);
    if(seconds>0 && h) actions.logLSit(day,h.t,level,seconds,sets.length);
    setStart(null);
  }
  return <>
    <Action label="L-sit opsional" primary onPress={()=>{
      setLevel(levels[s.skillLv.LSIT] ? s.skillLv.LSIT : 0);setOpen(true);
    }}/>
    {open && <Modal visible animationType="slide" onRequestClose={close}>
      <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.kicker}>HARI {day}   /   BONUS DENGAN DUMBBELL</Text>
          <Text style={styles.title}>{current.name}</Text>
          <View style={styles.row}>
            {levels.map((l,i)=><Pressable key={l.name} disabled={running} accessibilityRole="button"
              accessibilityLabel={l.name} accessibilityState={{selected:i===level,disabled:running}}
              onPress={()=>setLevel(i)} style={[styles.button,{flex:1},i===level&&styles.primary]}>
              <Text style={[styles.action,i===level&&{color:C.accentInk}]}>Lv {i+1}</Text>
            </Pressable>)}
          </View>
          <LSitPose level={level}/>
          <Text style={styles.cue}>{current.cue}</Text>
          <Text style={styles.body}>{supports}</Text>
          {sets.length>0 && <Text style={styles.kicker}>SET TERSIMPAN</Text>}
          {sets.map((v,i)=><View key={i} style={styles.row}>
            <Text style={[styles.body,{flex:1}]}>{i+1}   {levels[v.level]?.name}</Text>
            <Text style={styles.cue}>{v.seconds} dtk</Text>
          </View>)}
        </ScrollView>
        <View style={styles.footer}>
          <View style={styles.row}>
            <View style={{flex:1}}>
              <Text style={styles.cue}>{elapsed<0?'Bersiap':`Set ${sets.length+1}`}</Text>
              <Text style={styles.body}>Rekor level {best ? best+' dtk' : '—'}</Text>
            </View>
            <Text style={styles.clock}>{fmtTime(Math.abs(elapsed))}</Text>
          </View>
          <Action primary label={!running?'Mulai · persiapan 5 dtk':elapsed<1?'Batal': 'Stop & simpan'} onPress={toggle}/>
          {running ? (elapsed<1 ? <Text style={[styles.body,{textAlign:'center',minHeight:48}]}>Ambil posisi saat hitung mundur.</Text> :
            <Action label="Batalkan set" onPress={()=>setStart(null)}/>) :
            <Action label="Selesai" onPress={close}/>}
        </View>
      </SafeAreaView>
    </Modal>}
  </>;
}
const styles=StyleSheet.create({
  screen:{flex:1,backgroundColor:C.ink},
  content:{padding:20,gap:12},
  pose:{backgroundColor:C.card,borderRadius:14,height:154},
  row:{flexDirection:'row',alignItems:'center',gap:8},
  title:{fontFamily:F.condensed800,fontSize:36,color:C.paper},
  kicker:{fontFamily:F.condensed700,color:C.load,fontSize:15,letterSpacing:1},
  body:{fontFamily:F.body500,color:'#BEC5CE',fontSize:15,lineHeight:21},
  cue:{fontFamily:F.body600,color:C.paper,fontSize:17,lineHeight:22},
  button:{minHeight:48,justifyContent:'center',alignItems:'center',backgroundColor:C.inner,borderRadius:12,paddingHorizontal:10},
  primary:{backgroundColor:C.accent},
  action:{fontFamily:F.body600,color:C.paper,fontSize:16},
  footer:{padding:18,gap:8,backgroundColor:C.card},
  clock:{fontFamily:F.condensed800,fontSize:48,fontVariant:['tabular-nums'],color:C.accent},
});
