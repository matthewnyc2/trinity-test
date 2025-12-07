import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import Purchases, { 
  PurchasesPackage, 
  CustomerInfo,
  PurchasesOffering,
  LOG_LEVEL,
} from 'react-native-purchases';
import { Platform } from 'react-native';

const REVENUECAT_API_KEY = process.env.EXPO_PUBLIC_REVENUECAT_API_KEY || '';
const IS_TEST_RC_KEY = REVENUECAT_API_KEY.startsWith('test_');
const LOOKS_PROD_RC_KEY =
  REVENUECAT_API_KEY.startsWith('goog_') || REVENUECAT_API_KEY.startsWith('amzn_');

type SubscriptionTier = 'free' | 'basic' | 'pro';

interface RevenueCatContextType {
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

const RevenueCatContext = createContext<RevenueCatContextType | undefined>(undefined);

interface RevenueCatProviderProps {
  children: ReactNode;
}

export function RevenueCatProvider({ children }: RevenueCatProviderProps) {
  const [isReady, setIsReady] = useState(false);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);
  const [offerings, setOfferings] = useState<PurchasesOffering | null>(null);

  // Check entitlements - pro takes precedence over basic
  const hasPro = customerInfo?.entitlements.active['pro']?.isActive ?? false;
  const hasBasic = customerInfo?.entitlements.active['basic']?.isActive ?? false;
  
  // Determine subscription tier
  const subscriptionTier: SubscriptionTier = hasPro ? 'pro' : hasBasic ? 'basic' : 'free';
  const isPro = hasPro;
  const isBasic = hasBasic && !hasPro;

  useEffect(() => {
    const initRevenueCat = async () => {
      try {
        if (!REVENUECAT_API_KEY) {
          console.warn('RevenueCat API key not configured');
          setIsReady(true);
          return;
        }

        if (!LOOKS_PROD_RC_KEY || IS_TEST_RC_KEY) {
          console.warn(
            '[RevenueCat] Non-production or test key detected; skipping RevenueCat init for demo build.'
          );
          setIsReady(true);
          return;
        }

        Purchases.setLogLevel(LOG_LEVEL.DEBUG);

        if (Platform.OS === 'ios') {
          await Purchases.configure({ apiKey: REVENUECAT_API_KEY });
        } else if (Platform.OS === 'android') {
          await Purchases.configure({ apiKey: REVENUECAT_API_KEY });
        }

        // Get initial customer info
        const info = await Purchases.getCustomerInfo();
        setCustomerInfo(info);

        // Get offerings
        const offeringsResult = await Purchases.getOfferings();
        setOfferings(offeringsResult.current);

        setIsReady(true);
      } catch (error) {
        console.error('Failed to initialize RevenueCat:', error);
        setIsReady(true);
      }
    };

    initRevenueCat();

    // Listen for customer info updates
    const removeCustomerInfoListener =
      Purchases.addCustomerInfoUpdateListener((info) => {
        setCustomerInfo(info);
      }) ?? undefined;

    return () => {
      // Some environments (e.g., older Android Play Billing emulation) may return
      // undefined instead of a subscription object; guard before calling remove.
      removeCustomerInfoListener?.remove?.();
      if (typeof removeCustomerInfoListener === 'function') {
        removeCustomerInfoListener();
      }
    };
  }, []);

  const purchasePackage = async (pkg: PurchasesPackage): Promise<boolean> => {
    try {
      const { customerInfo: updatedInfo } = await Purchases.purchasePackage(pkg);
      setCustomerInfo(updatedInfo);
      return updatedInfo.entitlements.active['pro']?.isActive ?? false;
    } catch (error: any) {
      if (error.userCancelled) {
        console.log('User cancelled purchase');
        return false;
      }
      console.error('Purchase failed:', error);
      throw error;
    }
  };

  const restorePurchases = async (): Promise<boolean> => {
    try {
      const info = await Purchases.restorePurchases();
      setCustomerInfo(info);
      return info.entitlements.active['pro']?.isActive ?? false;
    } catch (error) {
      console.error('Restore failed:', error);
      throw error;
    }
  };

  const refreshCustomerInfo = async () => {
    try {
      const info = await Purchases.getCustomerInfo();
      setCustomerInfo(info);
    } catch (error) {
      console.error('Failed to refresh customer info:', error);
    }
  };

  return (
    <RevenueCatContext.Provider
      value={{
        isReady,
        customerInfo,
        offerings,
        isPro,
        isBasic,
        subscriptionTier,
        purchasePackage,
        restorePurchases,
        refreshCustomerInfo,
      }}
    >
      {children}
    </RevenueCatContext.Provider>
  );
}

export function useRevenueCat() {
  const context = useContext(RevenueCatContext);
  if (context === undefined) {
    throw new Error('useRevenueCat must be used within a RevenueCatProvider');
  }
  return context;
}
