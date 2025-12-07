import AsyncStorage from '@react-native-async-storage/async-storage';
import { onboardingKeyForUser } from './constants';

export async function setOnboardingStatus(userId: string): Promise<void> {
  try {
    await AsyncStorage.setItem(onboardingKeyForUser(userId), 'true');
  } catch (error) {
    console.error('Error setting onboarding status:', error);
  }
}
