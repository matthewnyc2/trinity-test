import Purchases from 'react-native-purchases';

export const refreshCustomerInfo = async () => {
  try {
    return await Purchases.getCustomerInfo();
  } catch (error) {
    console.error('Failed to refresh customer info:', error);
    throw error;
  }
};
