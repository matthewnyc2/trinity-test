import AsyncStorage from '@react-native-async-storage/async-storage';
import { onboardingKeyForUser } from './constants';

export async function getOnboardingStatus(userId: string): Promise<boolean> {
  try {
    const status = await AsyncStorage.getItem(onboardingKeyForUser(userId));
    return status === 'true';
  } catch (error) {
    console.error('Error getting onboarding status:', error);
    return false;
  }
}
