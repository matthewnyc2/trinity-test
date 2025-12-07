import React, { useEffect, useState } from 'react';
import Purchases, { CustomerInfo, PurchasesOffering } from 'react-native-purchases';
import { RevenueCatContext } from './context';
import { RevenueCatProviderProps } from './types';
import { initRevenueCat } from './initRevenueCat';
import { purchasePackage as purchasePackageUtil } from './purchasePackage';
import { restorePurchases as restorePurchasesUtil } from './restorePurchases';
import { refreshCustomerInfo as refreshCustomerInfoUtil } from './refreshCustomerInfo';
import { getSubscriptionInfo } from './subscriptionUtils';

export function RevenueCatProvider({ children }: RevenueCatProviderProps) {
  const [isReady, setIsReady] = useState(false);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);
  const [offerings, setOfferings] = useState<PurchasesOffering | null>(null);

  const { subscriptionTier, isPro, isBasic } = getSubscriptionInfo(customerInfo);

  useEffect(() => {
    const init = async () => {
      try {
        const { customerInfo: info, offerings: off } = await initRevenueCat();
        setCustomerInfo(info);
        setOfferings(off);
        setIsReady(true);
      } catch (error) {
        console.error('Failed to initialize RevenueCat:', error);
        setIsReady(true);
      }
    };

    init();

    const removeCustomerInfoListener =
      Purchases.addCustomerInfoUpdateListener((info) => {
        setCustomerInfo(info);
      }) ?? undefined;

    return () => {
      removeCustomerInfoListener?.remove?.();
      if (typeof removeCustomerInfoListener === 'function') {
        removeCustomerInfoListener();
      }
    };
  }, []);

  const purchasePackage = async (pkg: any): Promise<boolean> => {
    const { success, customerInfo: updatedInfo } = await purchasePackageUtil(pkg);
    if (updatedInfo) setCustomerInfo(updatedInfo);
    return success;
  };

  const restorePurchases = async (): Promise<boolean> => {
    const { success, customerInfo: updatedInfo } = await restorePurchasesUtil();
    if (updatedInfo) setCustomerInfo(updatedInfo);
    return success;
  };

  const refreshCustomerInfo = async () => {
    const info = await refreshCustomerInfoUtil();
    setCustomerInfo(info);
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
