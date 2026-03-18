import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

interface NameInputModalProps {
  visible: boolean;
  onSubmit: (player1: string, player2: string) => void;
}

export default function NameInputModal({ visible, onSubmit }: NameInputModalProps) {
  const [player1, setPlayer1] = useState('');
  const [player2, setPlayer2] = useState('');

  const handleSubmit = () => {
    if (player1.trim() && player2.trim()) {
      onSubmit(player1.trim(), player2.trim());
      setPlayer1('');
      setPlayer2('');
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.container}>
          <Text style={styles.title}>BEYBLADE X</Text>
          <Text style={styles.subtitle}>Digite os nomes dos jogadores</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Jogador 1</Text>
            <TextInput
              style={styles.input}
              value={player1}
              onChangeText={setPlayer1}
              placeholder="Nome do Jogador 1"
              placeholderTextColor="#666"
              maxLength={20}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Jogador 2</Text>
            <TextInput
              style={styles.input}
              value={player2}
              onChangeText={setPlayer2}
              placeholder="Nome do Jogador 2"
              placeholderTextColor="#666"
              maxLength={20}
            />
          </View>

          <TouchableOpacity
            style={[
              styles.button,
              (!player1.trim() || !player2.trim()) && styles.buttonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={!player1.trim() || !player2.trim()}
          >
            <Text style={styles.buttonText}>INICIAR PARTIDA</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '85%',
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 24,
    borderWidth: 2,
    borderColor: '#ff6b00',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ff6b00',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#ff6b00',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#0a0a0a',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#fff',
  },
  button: {
    backgroundColor: '#ff6b00',
    borderRadius: 8,
    padding: 16,
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: '#663300',
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,
  },
});