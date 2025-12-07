import { ReactNode } from 'react';
import { CustomerInfo, PurchasesOffering, PurchasesPackage } from 'react-native-purchases';

export type SubscriptionTier = 'free' | 'basic' | 'pro';

export interface RevenueCatContextType {
  isReady: boolean;
  customerInfo: CustomerInfo | null;
  offerings: PurchasesOffering | null;
  isPro: boolean;
  isBasic: boolean;
  subscriptionTier: SubscriptionTier;
  purchasePackage: (pkg: PurchasesPackage) => Promise<boolean>;
  restorePurchases: () => Promise<boolean>;
  refreshCustomerInfo: () => Promise<void>;
}

export interface RevenueCatProviderProps {
  children: ReactNode;
}
