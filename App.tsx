import { TrueSheet } from '@lodev09/react-native-true-sheet';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button, Text, View } from 'react-native';

const Root = createNativeStackNavigator();
const Menu = createNativeStackNavigator();

const Form = ({ navigation }: any) => (
  <View style={{ padding: 24 }}>
    <Button title="1. Open the sheet" onPress={() => TrueSheet.present('form')} />
    <TrueSheet name="form" detents={['auto']}>
      <View style={{ padding: 32, paddingBottom: 64 }}>
        <Text>Sheet of the Form screen</Text>
        <Button title="2. Go to Other" onPress={() => navigation.navigate('Other')} />
      </View>
    </TrueSheet>
  </View>
);

const Details = () => <Text style={{ padding: 24 }}>Details: no sheet belongs here</Text>;

const MenuStack = () => (
  <Menu.Navigator>
    <Menu.Screen name="Form" component={Form} />
    <Menu.Screen name="Details" component={Details} />
  </Menu.Navigator>
);

const Other = ({ navigation }: any) => (
  <View style={{ padding: 24 }}>
    <Button
      title="3. Back to Menu, on Details"
      onPress={() => navigation.popTo('Menu', { screen: 'Details' })}
    />
  </View>
);

export default function App() {
  return (
    <NavigationContainer>
      <Root.Navigator>
        <Root.Screen name="Menu" component={MenuStack} options={{ headerShown: false }} />
        <Root.Screen name="Other" component={Other} />
      </Root.Navigator>
    </NavigationContainer>
  );
}
