import AsyncStorage from '@react-native-async-storage/async-storage';

export interface MatchAction {
  player: string;
  action: string;
  points: number;
  timestamp: number;
}

export interface Match {
  id: string;
  date: number;
  player1Name: string;
  player2Name: string;
  player1Score: number;
  player2Score: number;
  winner: string;
  actions: MatchAction[];
}

const MATCHES_KEY = '@beyblade_matches';

export const saveMatch = async (match: Match): Promise<void> => {
  try {
    const existingMatches = await getMatches();
    const updatedMatches = [match, ...existingMatches].slice(0, 20); // Keep last 20
    await AsyncStorage.setItem(MATCHES_KEY, JSON.stringify(updatedMatches));
  } catch (error) {
    console.error('Error saving match:', error);
  }
};

export const getMatches = async (): Promise<Match[]> => {
  try {
    const matchesJson = await AsyncStorage.getItem(MATCHES_KEY);
    return matchesJson ? JSON.parse(matchesJson) : [];
  } catch (error) {
    console.error('Error loading matches:', error);
    return [];
  }
};

export const clearMatches = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(MATCHES_KEY);
  } catch (error) {
    console.error('Error clearing matches:', error);
  }
};