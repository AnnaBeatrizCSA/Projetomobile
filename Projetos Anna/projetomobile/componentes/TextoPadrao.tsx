
import {Text, StyleSheet} from "react-native";

export default function TextoPadrao({children, estiloEspecifico}: any){
    return <Text style={[estilos.padrao, estiloEspecifico]}> {children} </Text>
}

const estilos = StyleSheet.create({
  padrao: {
    fontSize: 15,
    textAlign: 'justify',
    lineHeight: 25,
    fontFamily: 'Gelasio',
  }
})