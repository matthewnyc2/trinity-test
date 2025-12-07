export const REVENUECAT_API_KEY = process.env.EXPO_PUBLIC_REVENUECAT_API_KEY || '';
export const IS_TEST_RC_KEY = REVENUECAT_API_KEY.startsWith('test_');
export const LOOKS_PROD_RC_KEY =
  REVENUECAT_API_KEY.startsWith('goog_') || REVENUECAT_API_KEY.startsWith('amzn_');
