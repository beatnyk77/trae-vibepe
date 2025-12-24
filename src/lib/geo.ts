export type CountryCode = 'IN' | 'US' | 'GB' | 'CA' | 'AU' | 'Other';

export interface GeoLocation {
  country: CountryCode;
  currency: 'INR' | 'USD';
}

export const detectLocation = async (): Promise<GeoLocation> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 600));

  // Mock Logic: 
  // In a real app, we'd use IPAPI or Cloudflare headers
  // Here, we randomly return 'IN' (India) or 'US' (Global) for demo purposes
  
  // 50% chance of being India
  const isIndia = Math.random() > 0.5;

  if (isIndia) {
    return { country: 'IN', currency: 'INR' };
  } else {
    return { country: 'US', currency: 'USD' };
  }
};
