
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar
} from 'react-native';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState('Text to Video');
  const [style, setStyle] = useState('Realistic');
  const [message, setMessage] = useState('');

  const stylesList = [
    'Realistic',
    'Anime',
    'Cartoon',
    'Cinematic',
    '3D'
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView>
        <Text style={styles.logo}>VIDIO AI ✨</Text>
        <Text style={styles.subtitle}>
          Imagine it. Create it.
        </Text>

        <Text style={styles.heading}>
          Create amazing videos
        </Text>

        <Text style={styles.label}>
          Choose creation mode
        </Text>

        <View style={styles.row}>
          {['Text to Video', 'Image to Video'].map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.mode,
                mode === item && styles.selected
              ]}
              onPress={() => setMode(item)}
            >
              <Text style={styles.buttonText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>
          Describe your video
        </Text>

        <TextInput
          style={styles.input}
          placeholder="A beautiful sunset over the ocean..."
          placeholderTextColor="#999"
          multiline
          value={prompt}
          onChangeText={setPrompt}
        />

        <Text style={styles.label}>
          Choose video style
        </Text>

        <View style={styles.row}>
          {stylesList.map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.styleButton,
                style === item && styles.selected
              ]}
              onPress={() => setStyle(item)}
            >
              <Text style={styles.buttonText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.generate}
          onPress={() => {
            setMessage(
              prompt.trim()
                ? 'Your video request is ready! AI generation will be connected next.'
                : 'Please describe your video first.'
            );
          }}
        >
          <Text style={styles.generateText}>
            ✨ Generate Video
          </Text>
        </TouchableOpacity>

        {message ? (
          <Text style={styles.message}>{message}</Text>
        ) : null}

        <Text style={styles.footer}>
          My Videos  •  Settings  •  Profile
        </Text>
        <Text style={styles.small}>
          Powered by Vidio AI
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B18',
    padding: 22,
    paddingTop: 55
  },
  logo: {
    color: '#9B82FF',
    fontSize: 30,
    fontWeight: 'bold'
  },
  subtitle: {
    color: '#AAA',
    marginTop: 5
  },
  heading: {
    color: 'white',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 40
  },
  label: {
    color: 'white',
    fontSize: 16,
    marginTop: 28,
    marginBottom: 12
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9
  },
  mode: {
    backgroundColor: '#20243A',
    padding: 13,
    borderRadius: 12
  },
  selected: {
    backgroundColor: '#6547DB'
  },
  buttonText: {
    color: 'white',
    fontSize: 12
  },
  input: {
    backgroundColor: '#171B30',
    color: 'white',
    padding: 16,
    height: 120,
    borderRadius: 14,
    textAlignVertical: 'top'
  },
  styleButton: {
    backgroundColor: '#20243A',
    padding: 12,
    borderRadius: 10
  },
  generate: {
    backgroundColor: '#8159FF',
    padding: 18,
    borderRadius: 14,
    marginTop: 35,
    alignItems: 'center'
  },
  generateText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold'
  },
  message: {
    color: '#B9A8FF',
    marginTop: 20,
    textAlign: 'center'
  },
  footer: {
    color: 'white',
    textAlign: 'center',
    marginTop: 50
  },
  small: {
    color: '#888',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 30
  }
});
