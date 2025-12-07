export const supabase = {
  auth: {
    signInWithOAuth: jest.fn(),
    onAuthStateChange: jest.fn(() => ({
      data: { subscription: { unsubscribe: jest.fn() } },
    })),
    startAutoRefresh: jest.fn(),
  },
};
