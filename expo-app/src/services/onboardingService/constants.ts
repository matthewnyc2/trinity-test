export const ONBOARDING_KEY = 'onboarding_completed';

export const onboardingKeyForUser = (userId: string) => `${ONBOARDING_KEY}:${userId}`;
