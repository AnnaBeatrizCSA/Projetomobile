//Menu
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from '@expo/vector-icons/Ionicons';

//Importando a fonte
import { Gelasio_400Regular, Gelasio_400Regular_Italic, useFonts,  } from "@expo-google-fonts/gelasio";

import Produtos from './telas/Produtos/index'
import ListaProdutos from "./telas/mocks/listaProdutos";

function MenuProdutos(){
  return <Produtos {...ListaProdutos} />
}

//Tela do Sobre
import Sobre from './telas/Sobre'

//Configfuração do Menu
const Tab = createBottomTabNavigator();

//Estrutura do Menu
function Menu(){

  return <Tab.Navigator
            screenOptions={({route})=>({
              tabBarIcon: ({focused,color})=> {
                let iconName;

                if(route.name === "Sobre"){
                  iconName = focused
                  ? 'flower'
                  : 'flower-outline';
                } else if (route.name === "Produtos"){
                  iconName = focused
                  ? 'bag'
                  : 'bag-outline';
                }
                else if (route.name === "Perfil"){
                  iconName = focused
                  ? 'person'
                  : 'person-outline';
                }
                return <Ionicons name={iconName} size={22} color={color}/>             
              },
              headerShown: false,
              tabBarActiveTintColor: 'rgb(219,73,110)',  /*mudando as configurações do bar*/
              tabBarInactiveTintColor: 'gray',
            })}>
             <Tab.Screen name="Sobre" component={Sobre}/>
             <Tab.Screen name="Produtos" component={MenuProdutos}/>
             <Tab.Screen name="Perfil" component={Sobre}/>
         </Tab.Navigator>  
}


export default function App() {

  const [fonteCarregada] = useFonts({
    "Gelasio": Gelasio_400Regular
  });

  if (!fonteCarregada){
    return <View></View>;
  }

  return (
    <NavigationContainer>
      <Menu/>
    </NavigationContainer>
  );
}
