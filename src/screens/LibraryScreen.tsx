import { levels } from '../lsit';
import { LSitPose } from '../components/LSit';
import { Image } from 'expo-image';
import React, { useMemo, useState } from 'react';
import { Alert, Linking, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DemoImage } from '../components/DemoImage';
import { guides, labels, library, pictures } from '../library';
import { SK_IMG } from '../skills';
import { useStore } from '../store';
import { COLORS as C, FONT as F, GROUP_HUE } from '../theme';

function GuideSheet({name,close}:{name:string;close:()=>void}) {
  const g=guides[name];
  const level=levels.findIndex(l=>l.name===name);
  return <Modal animationType="slide" visible onRequestClose={close}>
    <SafeAreaView style={styles.screen}>
      <View style={styles.head}>
        <Text style={[styles.title,{flex:1}]}>{name}</Text>
        <Pressable onPress={close} accessibilityRole="button" style={styles.close}>
          <Text style={styles.action}>Close</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        {level>=0 ? <LSitPose level={level}/> : pictures[name] ? <Image accessibilityLabel={name} source={SK_IMG(pictures[name])} contentFit="contain"
          style={{width:'100%',aspectRatio:1.45,backgroundColor:C.paper,borderRadius:14}}/> :
          <DemoImage key={name} name={name}/>}
        {name==='Belt squat' && <Pressable accessibilityRole="link" style={styles.close}
          onPress={()=>Linking.openURL('https://cdn.muscleandstrength.com/exercises/weighted-squat.html').catch(()=>Alert.alert('Unable to open the video'))}>
          <Text style={styles.action}>Belt squat video · Muscle & Strength</Text>
        </Pressable>}
        <Text style={styles.label}>Target muscles</Text>
        <Text style={styles.copy}>{g.target}</Text>
        <Text style={styles.label}>How to do it</Text>
        {[g.setup,g.move].map((line,i)=><View key={i} style={styles.step}>
          <Text style={styles.action}>{i+1}.</Text><Text style={[styles.copy,{flex:1}]}>{line}</Text>
        </View>)}
        <Text style={[styles.label,{color:C.load}]}>Common mistakes</Text>
        <Text style={styles.copy}>{g.avoid}</Text>
      </ScrollView>
    </SafeAreaView>
  </Modal>;
}

export function LibraryScreen(){
  const {state}=useStore();
  const groups=useMemo(()=>library(state),[state.prog,state.order,state.skillLv]);
  const [open,setOpen]=useState('');
  const [query,setQuery]=useState('');
  const [selected,setSelected]=useState('');
  const key=query.trim().toLowerCase();
  const visible=groups.map(({group,items})=>({group,items:items.filter(({name})=>
    [name,labels[group],guides[name].target].join(' ').toLowerCase().includes(key))})).filter(g=>g.items.length);
  return <View style={styles.screen}>
    <View style={{padding:18,gap:12}}>
      <Text style={styles.title}>Exercises</Text>
      <TextInput accessibilityLabel="Search exercises" placeholder="Search by exercise or muscle" placeholderTextColor={C.paperDim}
        value={query} onChangeText={v=>{setQuery(v);setOpen('')}} autoCorrect={false} autoCapitalize="none" style={styles.search}/>
    </View>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.body,{paddingTop:0}]}>
      {!visible.length && <Text style={styles.muted}>No matches. Try a different exercise or muscle.</Text>}
      {visible.map(({group,items})=>{
        const expanded=open===group||(!open&&!!key);
        return <View key={group} style={styles.group}>
          <Pressable accessibilityRole="button" accessibilityState={{expanded}} accessibilityLabel={labels[group]}
            onPress={()=>setOpen(expanded?'closed':group)} style={styles.groupHead}>
            <Text style={[styles.name,{color:GROUP_HUE[group]}]}>{labels[group]}</Text>
            <Text style={styles.muted}>{items.length}</Text>
            <Text style={styles.label}>{expanded?'−':'+'}</Text>
          </Pressable>
          {expanded && items.map(({name,days},i)=><View key={name}>
            {(!i||!!items[i-1].days.length!==!!days.length) && <Text style={styles.section}>{days.length?'In your program':'Other exercises'}</Text>}
            <Pressable accessibilityRole="button" accessibilityLabel={name} style={styles.item} onPress={()=>setSelected(name)}>
              <View style={{flex:1,gap:3}}>
                <Text style={styles.copy}>{name}</Text>
                {!!days.length && <Text style={styles.muted}>{days.length === 1 ? 'Day' : 'Days'} {days.join(', ')}</Text>}
              </View>
              <Text style={styles.action}>›</Text>
            </Pressable>
          </View>)}
        </View>
      })}
    </ScrollView>
    {!!selected && <GuideSheet name={selected} close={()=>setSelected('')}/>}
  </View>;
}
const styles=StyleSheet.create({
  screen:{flex:1,backgroundColor:C.ink},
  body:{padding:18,paddingBottom:42,gap:10},
  head:{flexDirection:'row',alignItems:'center',paddingHorizontal:18,paddingVertical:12,gap:8},
  title:{fontFamily:F.condensed800,fontSize:36,color:C.paper},
  search:{backgroundColor:C.inner,color:C.paper,fontFamily:F.body500,fontSize:16,paddingHorizontal:14,minHeight:48,borderRadius:12},
  group:{backgroundColor:C.card,borderRadius:14,paddingHorizontal:14},
  groupHead:{flexDirection:'row',alignItems:'center',gap:12,minHeight:60},
  name:{flex:1,fontFamily:F.condensed700,fontSize:23},
  item:{minHeight:50,borderTopWidth:1,borderColor:C.hairline,flexDirection:'row',alignItems:'center',paddingVertical:12,gap:8},
  section:{fontFamily:F.body600,fontSize:14,color:C.accent,marginTop:10,marginBottom:10},
  copy:{fontFamily:F.body500,color:C.paper,fontSize:17,lineHeight:24},
  muted:{fontFamily:F.body500,color:'#B3BDC9',fontSize:14,lineHeight:20},
  label:{fontFamily:F.condensed700,color:C.paper,fontSize:23,marginTop:6},
  step:{flexDirection:'row',gap:12},
  close:{minHeight:48,justifyContent:'center',paddingHorizontal:10},
  action:{fontFamily:F.body600,fontSize:17,color:C.accent},
});
