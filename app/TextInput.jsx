// TextInput Box Enter the letter Next Line Show The letters

import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function TextInputExample() {
    const [text, setText] = useState('');
    const [letters, setLetters] = useState([]);
    const handleTextChange = (newText) => {
        setText(newText);
        const newLetters = newText.split('');
        setLetters(newLetters);
    };
 
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                value={text}
                onChangeText={handleTextChange}
                placeholder="Type here..."
            />
            <View style={styles.lettersContainer}>
                {letters.map((letter, index) => (
                    <Text key={index} style={styles.letter}>{letter}</Text>
                ))}
            </View> 
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
        paddingTop: 40,
    },
    input: {
        marginBottom: 10,
        paddingHorizontal: 10,
        height: 40,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        backgroundColor: '#fff',
    },
    // lettersContainer:{
    //     flexDirection:'row',
    // }
 
    
    
});