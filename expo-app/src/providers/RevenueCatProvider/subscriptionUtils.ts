import { CustomerInfo } from 'react-native-purchases';
import { SubscriptionTier } from './types';

export const getSubscriptionInfo = (customerInfo: CustomerInfo | null) => {
  const hasPro = customerInfo?.entitlements.active['pro']?.isActive ?? false;
  const hasBasic = customerInfo?.entitlements.active['basic']?.isActive ?? false;
  
  const subscriptionTier: SubscriptionTier = hasPro ? 'pro' : hasBasic ? 'basic' : 'free';
  const isPro = hasPro;
  const isBasic = hasBasic && !hasPro;

  return { subscriptionTier, isPro, isBasic };
};
