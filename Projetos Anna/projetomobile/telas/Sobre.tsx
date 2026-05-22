import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import {useVideoPlayer, VideoView} from "expo-video";

import TextoPadrao from '../componentes/TextoPadrao';

export default function Sobre() {

const player = useVideoPlayer('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', player=>{player.loop=true ;player.play();});

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="auto" />
      <Image source= {require('../assets/logo.png')} style={styles.logo} resizeMode='contain'/>
      <TextoPadrao estiloEspecifico ={styles.texto}>
        A Anna maquiagens surgiu com o objetivo de inovar o mundo das makes, {'\n'} apostando no mundo sustentável e juntando esses dois mundos.
      </TextoPadrao>
      <VideoView player={player} style= {styles.video} allowsPictureInPicture/>
    </ScrollView> 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fde6eb',
    paddingHorizontal: 16,
  },
   logo: {
    width: 300,
    height: 300,
    alignSelf: 'center',
   },
   video:{
    width: 350,
    height: 275,
    alignSelf: 'center',
   },
   texto:{
    color:'black',
   }
});