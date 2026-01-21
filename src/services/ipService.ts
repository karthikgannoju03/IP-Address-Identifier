import axios from 'axios';
import { IPInfo, IPType } from '../types';

const API_KEY = ''; // Free tier doesn't require API key for own IP lookups

// Use ipinfo.io API
const ipinfoAPI = axios.create({
  baseURL: 'https://ipinfo.io',
  timeout: 10000,
});

export const getCurrentIPInfo = async (): Promise<IPInfo> => {
  try {
    const response = await ipinfoAPI.get('/json', {
      params: {
        token: API_KEY,
      },
    });
    return processIPData(response.data);
  } catch (error) {
    console.error('Error fetching current IP info:', error);
    throw new Error('Unable to fetch information for your IP address');
  }
};

export const getIPInfo = async (ip: string): Promise<IPInfo> => {
  try {
    const response = await ipinfoAPI.get(`/${ip}/json`, {
      params: {
        token: API_KEY,
      },
    });
    return processIPData(response.data);
  } catch (error) {
    console.error(`Error fetching info for IP ${ip}:`, error);
    throw new Error(`Unable to fetch information for IP address: ${ip}`);
  }
};

export const determineIPType = (ipInfo: IPInfo): IPType => {
  if (!ipInfo) return 'unknown';
  
  // Check for privacy-related properties
  const privacy = ipInfo.privacy;
  if (!privacy) return 'normal';
  
  // Check for Tor first as it's the highest priority
  if (privacy.tor) return 'tor';
  
  // Check for any anonymizing services
  if (privacy.vpn || privacy.proxy || privacy.relay) return 'anonymous';
  
  // If hosting is true but no other privacy flags, still consider it normal
  return 'normal';
};

export const isValidIP = (ip: string): boolean => {
  // IPv4 regex pattern
  const ipv4Pattern = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  
  // IPv6 regex pattern (simplified)
  const ipv6Pattern = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
  
  return ipv4Pattern.test(ip) || ipv6Pattern.test(ip);
};

const processIPData = (data: any): IPInfo => {
  // Add mock privacy data for testing if not provided by the API
  // Remove this in production or when using a paid API key
  if (!data.privacy) {
    data.privacy = {
      vpn: false,
      proxy: false,
      tor: false,
      relay: false,
      hosting: false,
      service: null
    };
  }
  
  // Determine IP type (IPv4 or IPv6)
  const ipType = data.ip && data.ip.includes(':') ? 'IPv6' : 'IPv4';
  
  // Check if it's a private IP
  const isPrivate = isPrivateIP(data.ip);
  
  return {
    ...data,
    ipType,
    isPrivate,
  };
};

const isPrivateIP = (ip: string): boolean => {
  // Check if IPv6
  if (ip.includes(':')) {
    return ip.startsWith('fc00:') || ip.startsWith('fd') || ip === '::1';
  }
  
  // Check if IPv4 private ranges
  const parts = ip.split('.').map(Number);
  
  // 10.0.0.0 - 10.255.255.255
  if (parts[0] === 10) return true;
  
  // 172.16.0.0 - 172.31.255.255
  if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  
  // 192.168.0.0 - 192.168.255.255
  if (parts[0] === 192 && parts[1] === 168) return true;
  
  // 127.0.0.0 - 127.255.255.255 (localhost)
  if (parts[0] === 127) return true;
  
  return false;
};