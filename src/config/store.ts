export interface StoreConfig {
  brandName: string;
  tagline: string;
  valuePillars: string[];
  logoUrl: string;
  currencySymbol: string;
  currencyCode: string;
  whatsappNumber: string;
  displayPhone: string;
  email: string;
  location: string;
  deliveryCoverage: string;
  openingHours: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
}

/**
 * Store configuration for DIMS GADGETS (Nigeria).
 */
export const STORE_CONFIG: StoreConfig = {
  brandName: "DIMS GADGETS",
  tagline: "Better Gadgets, Better Life",
  valuePillars: ["Smart Choice.", "Best Quality.", "Great Price."],
  logoUrl: "/assets/aistudio/Dims_Gadgets_Modern_Tech_Logo_2d4cb795.png",
  currencySymbol: "₦",
  currencyCode: "NGN",
  whatsappNumber: "2348100323407",
  displayPhone: "08100323407",
  email: "hello@dimsgadgets.ng",
  location: "14 Otigba Street, Computer Village, Ikeja, Lagos, Nigeria",
  deliveryCoverage: "Same-day Lagos dispatch · Nationwide delivery across Nigeria",
  openingHours: "Mon – Sat · 08:30 – 19:00 WAT",
  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },
};
