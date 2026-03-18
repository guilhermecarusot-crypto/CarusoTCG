import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import NameInputModal from '../components/NameInputModal';
import HistoryModal from '../components/HistoryModal';
import WinnerModal from '../components/WinnerModal';
import { saveMatch, MatchAction } from '../utils/storage';

export default function Index() {
  const [showNameInput, setShowNameInput] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [showWinner, setShowWinner] = useState(false);
  
  const [player1Name, setPlayer1Name] = useState('');
  const [player2Name, setPlayer2Name] = useState('');
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [history, setHistory] = useState<MatchAction[]>([]);

  const addPoints = (player: number, points: number, action: string) => {
    const playerName = player === 1 ? player1Name : player2Name;
    const newAction: MatchAction = {
      player: playerName,
      action,
      points,
      timestamp: Date.now(),
    };

    setHistory([newAction, ...history]);

    if (player === 1) {
      const newScore = player1Score + points;
      setPlayer1Score(newScore);
      if (newScore >= 4) {
        setTimeout(() => checkWinner(newScore, player2Score), 500);
      }
    } else {
      const newScore = player2Score + points;
      setPlayer2Score(newScore);
      if (newScore >= 4) {
        setTimeout(() => checkWinner(player1Score, newScore), 500);
      }
    }
  };

  const adjustScore = (player: number, delta: number) => {
    if (player === 1) {
      const newScore = Math.max(0, Math.min(6, player1Score + delta));
      setPlayer1Score(newScore);
      if (newScore >= 4) {
        setTimeout(() => checkWinner(newScore, player2Score), 500);
      }
    } else {
      const newScore = Math.max(0, Math.min(6, player2Score + delta));
      setPlayer2Score(newScore);
      if (newScore >= 4) {
        setTimeout(() => checkWinner(player1Score, newScore), 500);
      }
    }
  };

  const checkWinner = async (p1Score: number, p2Score: number) => {
    if (p1Score >= 4 || p2Score >= 4) {
      const winner = p1Score > p2Score ? player1Name : player2Name;
      
      // Save match to storage
      await saveMatch({
        id: Date.now().toString(),
        date: Date.now(),
        player1Name,
        player2Name,
        player1Score: p1Score,
        player2Score: p2Score,
        winner,
        actions: history,
      });
      
      setShowWinner(true);
    }
  };

  const resetMatch = () => {
    Alert.alert(
      'Resetar Partida',
      'Tem certeza que deseja resetar a pontuação?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Resetar',
          style: 'destructive',
          onPress: () => {
            setPlayer1Score(0);
            setPlayer2Score(0);
            setHistory([]);
          },
        },
      ]
    );
  };

  const startNewMatch = () => {
    setPlayer1Score(0);
    setPlayer2Score(0);
    setHistory([]);
    setShowWinner(false);
    setShowNameInput(true);
  };

  const handleNamesSubmit = (p1: string, p2: string) => {
    setPlayer1Name(p1);
    setPlayer2Name(p2);
    setShowNameInput(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />

      {/* Player 1 Section (Top) */}
      <View style={styles.playerSection}>
        <View style={styles.headerRow}>
          <View style={styles.scoreDisplay}>
            <Text style={styles.playerName}>{player1Name}</Text>
            <Text style={styles.score}>{player1Score}</Text>
          </View>
          <View style={styles.headerButtons}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => setShowHistory(true)}
            >
              <Ionicons name="list" size={24} color="#ff6b00" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={resetMatch}>
              <Ionicons name="refresh" size={24} color="#ff6b00" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.adjustButtons, { marginVertical: 16 }]}>
          <TouchableOpacity
            style={styles.adjustButton}
            onPress={() => adjustScore(1, -1)}
          >
            <Ionicons name="remove" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.adjustButton}
            onPress={() => adjustScore(1, 1)}
          >
            <Ionicons name="add" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.finishButtons}>
          <TouchableOpacity
            style={[styles.finishButton, styles.spinButton]}
            onPress={() => addPoints(1, 1, 'Spin Finish')}
          >
            <Text style={styles.finishButtonText}>SPIN</Text>
            <Text style={styles.finishPoints}>+1</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.finishButton, styles.overButton]}
            onPress={() => addPoints(1, 2, 'Over Finish')}
          >
            <Text style={styles.finishButtonText}>OVER</Text>
            <Text style={styles.finishPoints}>+2</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.finishButton, styles.burstButton]}
            onPress={() => addPoints(1, 2, 'Burst Finish')}
          >
            <Text style={styles.finishButtonText}>BURST</Text>
            <Text style={styles.finishPoints}>+2</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.finishButton, styles.xtremeButton]}
            onPress={() => addPoints(1, 3, 'Xtreme Finish')}
          >
            <Text style={styles.finishButtonText}>XTREME</Text>
            <Text style={styles.finishPoints}>+3</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider}>
        <Text style={styles.dividerText}>VS</Text>
      </View>

      {/* Player 2 Section (Bottom - Rotated) */}
      <View style={[styles.playerSection, styles.player2Section]}>
        <View style={styles.player2Header}>
          <View style={styles.adjustButtons}>
            <TouchableOpacity
              style={styles.adjustButton}
              onPress={() => adjustScore(2, 1)}
            >
              <Ionicons name="add" size={28} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.adjustButton}
              onPress={() => adjustScore(2, -1)}
            >
              <Ionicons name="remove" size={28} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.scoreDisplay}>
            <Text style={styles.score}>{player2Score}</Text>
            <Text style={styles.playerName}>{player2Name}</Text>
          </View>

          <View style={styles.headerButtons}>
            <TouchableOpacity style={styles.iconButton} onPress={resetMatch}>
              <Ionicons name="refresh" size={24} color="#ff6b00" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => setShowHistory(true)}
            >
              <Ionicons name="list" size={24} color="#ff6b00" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.finishButtons}>
          <TouchableOpacity
            style={[styles.finishButton, styles.xtremeButton]}
            onPress={() => addPoints(2, 3, 'Xtreme Finish')}
          >
            <Text style={styles.finishButtonText}>XTREME</Text>
            <Text style={styles.finishPoints}>+3</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.finishButton, styles.burstButton]}
            onPress={() => addPoints(2, 2, 'Burst Finish')}
          >
            <Text style={styles.finishButtonText}>BURST</Text>
            <Text style={styles.finishPoints}>+2</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.finishButton, styles.overButton]}
            onPress={() => addPoints(2, 2, 'Over Finish')}
          >
            <Text style={styles.finishButtonText}>OVER</Text>
            <Text style={styles.finishPoints}>+2</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.finishButton, styles.spinButton]}
            onPress={() => addPoints(2, 1, 'Spin Finish')}
          >
            <Text style={styles.finishButtonText}>SPIN</Text>
            <Text style={styles.finishPoints}>+1</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Modals */}
      <NameInputModal
        visible={showNameInput}
        onSubmit={handleNamesSubmit}
      />

      <HistoryModal
        visible={showHistory}
        onClose={() => setShowHistory(false)}
        actions={history}
      />

      <WinnerModal
        visible={showWinner}
        winnerName={player1Score > player2Score ? player1Name : player2Name}
        player1Name={player1Name}
        player1Score={player1Score}
        player2Name={player2Name}
        player2Score={player2Score}
        onNewMatch={startNewMatch}
        onClose={() => setShowWinner(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  playerSection: {
    flex: 1,
    padding: 16,
    paddingBottom: 24,
    justifyContent: 'space-between',
    zIndex: 1,
  },
  player2Section: {
    transform: [{ rotate: '180deg' }],
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreDisplay: {
    alignItems: 'center',
  },
  playerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  score: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#ff6b00',
    lineHeight: 72,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 48,
    height: 48,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  finishButtons: {
    gap: 8,
    marginBottom: 12,
  },
  finishButton: {
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 52,
  },
  spinButton: {
    backgroundColor: '#4CAF50',
  },
  overButton: {
    backgroundColor: '#2196F3',
  },
  burstButton: {
    backgroundColor: '#9C27B0',
  },
  xtremeButton: {
    backgroundColor: '#ff6b00',
  },
  finishButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
  },
  finishPoints: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  adjustButtons: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
    zIndex: 10,
  },
  player2Header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  adjustButton: {
    width: 60,
    height: 60,
    backgroundColor: '#1a1a1a',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ff6b00',
  },
  divider: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    zIndex: 0,
    marginVertical: 12,
  },
  dividerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ff6b00',
    letterSpacing: 2,
  },
});