import Purchases from 'react-native-purchases';

export const restorePurchases = async (): Promise<{ success: boolean; customerInfo: any }> => {
  try {
    const info = await Purchases.restorePurchases();
    return { 
      success: info.entitlements.active['pro']?.isActive ?? false, 
      customerInfo: info 
    };
  } catch (error) {
    console.error('Restore failed:', error);
    throw error;
  }
};
