export interface IPInfo {
  ip: string;
  hostname?: string;
  city?: string;
  region?: string;
  country?: string;
  loc?: string;
  org?: string;
  postal?: string;
  timezone?: string;
  asn?: {
    asn: string;
    name: string;
    domain: string;
    route: string;
    type: string;
  };
  company?: {
    name: string;
    domain: string;
    type: string;
  };
  privacy?: {
    vpn: boolean;
    proxy: boolean;
    tor: boolean;
    relay: boolean;
    hosting: boolean;
    service: string;
  };
  abuse?: {
    address: string;
    country: string;
    email: string;
    name: string;
    network: string;
    phone: string;
  };
  domains?: {
    total: number;
    domains: string[];
  };
  isPrivate?: boolean;
  ipType?: 'IPv4' | 'IPv6';
  loading?: boolean;
  error?: string;
}

export interface RecentIP {
  ip: string;
  timestamp: number;
  country?: string;
}

export type IPType = 'normal' | 'anonymous' | 'tor' | 'unknown';

export interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}