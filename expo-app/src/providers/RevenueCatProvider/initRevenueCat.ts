import Purchases, { LOG_LEVEL } from 'react-native-purchases';
import { Platform } from 'react-native';
import { REVENUECAT_API_KEY, IS_TEST_RC_KEY, LOOKS_PROD_RC_KEY } from './constants';

export const initRevenueCat = async () => {
  if (!REVENUECAT_API_KEY) {
    console.warn('RevenueCat API key not configured');
    return { customerInfo: null, offerings: null };
  }

  if (!LOOKS_PROD_RC_KEY || IS_TEST_RC_KEY) {
    console.warn(
      '[RevenueCat] Non-production or test key detected; skipping RevenueCat init for demo build.'
    );
    return { customerInfo: null, offerings: null };
  }

  Purchases.setLogLevel(LOG_LEVEL.DEBUG);

  if (Platform.OS === 'ios') {
    await Purchases.configure({ apiKey: REVENUECAT_API_KEY });
  } else if (Platform.OS === 'android') {
    await Purchases.configure({ apiKey: REVENUECAT_API_KEY });
  }

  const customerInfo = await Purchases.getCustomerInfo();
  const offeringsResult = await Purchases.getOfferings();
  
  return { customerInfo, offerings: offeringsResult.current };
};
