// On Off button:

import {useState} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

export default function () {
  const [onOff, setOnoff] = useState(""); // State to store on/off state

  // Function to toggle on/off state
  function onoffbutton() {
        setOnoff(!onOff); // ! onOff toggles the state between true and false.
    }

  // Render the component with on/off state and button
  return (
    <View style={Styles.Container}>
      <Text>Button is {onOff? 'ON' : 'OFF'}</Text>
      <Button title={onOff? 'Turn Off' : 'Turn On'}  
      color={onOff? 'red' : 'green' }  onPress={onoffbutton} /> 
    </View>
  );
 } 

 // Styles
 const Styles = StyleSheet.create({
    Container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    

 });

 