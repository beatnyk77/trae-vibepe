export interface PaymentSession {
  orderId: string;
  provider: 'Cashfree' | 'LemonSqueezy';
  amount: number;
  currency: string;
}

export const initPaymentSession = async (
  username: string, 
  amount: number, 
  currency: string
): Promise<PaymentSession> => {
  // Simulate API Call
  await new Promise(resolve => setTimeout(resolve, 1000));

  const provider = currency === 'INR' ? 'Cashfree' : 'LemonSqueezy';
  
  return {
    orderId: `order_${Math.random().toString(36).substring(7)}`,
    provider,
    amount,
    currency
  };
};
