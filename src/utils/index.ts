// Helper functions and utility formats will go here

export const formatCurrency = (amount: number) => {
  return `₹${amount.toLocaleString('en-IN')}`;
};
