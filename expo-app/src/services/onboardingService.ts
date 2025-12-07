import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = 'onboarding_completed';
const onboardingKeyForUser = (userId: string) => `${ONBOARDING_KEY}:${userId}`;

export async function getOnboardingStatus(userId: string): Promise<boolean> {
  try {
    const status = await AsyncStorage.getItem(onboardingKeyForUser(userId));
    return status === 'true';
  } catch (error) {
    console.error('Error getting onboarding status:', error);
    return false;
  }
}

export async function setOnboardingStatus(userId: string): Promise<void> {
  try {
    await AsyncStorage.setItem(onboardingKeyForUser(userId), 'true');
  } catch (error) {
    console.error('Error setting onboarding status:', error);
  }
}
