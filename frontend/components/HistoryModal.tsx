import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MatchAction } from '../utils/storage';

interface HistoryModalProps {
  visible: boolean;
  onClose: () => void;
  actions: MatchAction[];
}

const getActionColor = (action: string) => {
  if (action.includes('Spin')) return '#4CAF50';
  if (action.includes('Over') || action.includes('Burst')) return '#2196F3';
  if (action.includes('Xtreme')) return '#ff6b00';
  return '#666';
};

export default function HistoryModal({ visible, onClose, actions }: HistoryModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>HISTÓRICO DA PARTIDA</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={28} color="#fff" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scrollView}>
            {actions.length === 0 ? (
              <Text style={styles.emptyText}>Nenhuma ação registrada ainda</Text>
            ) : (
              actions.map((action, index) => (
                <View
                  key={index}
                  style={[
                    styles.actionItem,
                    { borderLeftColor: getActionColor(action.action) },
                  ]}
                >
                  <Text style={styles.playerName}>{action.player}</Text>
                  <Text style={styles.actionText}>{action.action}</Text>
                  <Text style={styles.pointsText}>+{action.points}</Text>
                </View>
              ))
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    borderTopWidth: 3,
    borderTopColor: '#ff6b00',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff6b00',
    letterSpacing: 1,
  },
  closeButton: {
    padding: 4,
  },
  scrollView: {
    padding: 16,
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
  },
  actionItem: {
    backgroundColor: '#0a0a0a',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  playerName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  actionText: {
    color: '#999',
    fontSize: 14,
    marginBottom: 4,
  },
  pointsText: {
    color: '#ff6b00',
    fontSize: 18,
    fontWeight: 'bold',
  },
});