import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface WinnerModalProps {
  visible: boolean;
  winnerName: string;
  player1Name: string;
  player1Score: number;
  player2Name: string;
  player2Score: number;
  onNewMatch: () => void;
  onClose: () => void;
}

export default function WinnerModal({
  visible,
  winnerName,
  player1Name,
  player1Score,
  player2Name,
  player2Score,
  onNewMatch,
  onClose,
}: WinnerModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Ionicons name="trophy" size={80} color="#ff6b00" style={styles.trophy} />
          
          <Text style={styles.title}>VITÓRIA!</Text>
          <Text style={styles.winnerText}>{winnerName}</Text>
          <Text style={styles.subtitle}>venceu a partida!</Text>

          <View style={styles.scoreContainer}>
            <View style={styles.scoreRow}>
              <Text style={styles.scoreName}>{player1Name}</Text>
              <Text style={styles.scorePoints}>{player1Score} pontos</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.scoreRow}>
              <Text style={styles.scoreName}>{player2Name}</Text>
              <Text style={styles.scorePoints}>{player2Score} pontos</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.buttonPrimary} onPress={onNewMatch}>
            <Text style={styles.buttonPrimaryText}>NOVA PARTIDA</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonSecondary} onPress={onClose}>
            <Text style={styles.buttonSecondaryText}>CONTINUAR</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    padding: 32,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ff6b00',
  },
  trophy: {
    marginBottom: 16,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ff6b00',
    marginBottom: 8,
    letterSpacing: 2,
  },
  winnerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
    marginBottom: 32,
  },
  scoreContainer: {
    width: '100%',
    backgroundColor: '#0a0a0a',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  scoreName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  scorePoints: {
    color: '#ff6b00',
    fontSize: 16,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#333',
    marginVertical: 8,
  },
  buttonPrimary: {
    backgroundColor: '#ff6b00',
    borderRadius: 8,
    padding: 16,
    width: '100%',
    marginBottom: 12,
  },
  buttonPrimaryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,
  },
  buttonSecondary: {
    borderWidth: 1,
    borderColor: '#ff6b00',
    borderRadius: 8,
    padding: 16,
    width: '100%',
  },
  buttonSecondaryText: {
    color: '#ff6b00',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,
  },
});