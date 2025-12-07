import Purchases, { PurchasesPackage } from 'react-native-purchases';

export const purchasePackage = async (pkg: PurchasesPackage): Promise<{ success: boolean; customerInfo: any }> => {
  try {
    const { customerInfo: updatedInfo } = await Purchases.purchasePackage(pkg);
    return { 
      success: updatedInfo.entitlements.active['pro']?.isActive ?? false, 
      customerInfo: updatedInfo 
    };
  } catch (error: any) {
    if (error.userCancelled) {
      console.log('User cancelled purchase');
      return { success: false, customerInfo: null };
    }
    console.error('Purchase failed:', error);
    throw error;
  }
};
