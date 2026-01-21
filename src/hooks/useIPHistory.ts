import { useState, useEffect } from 'react';
import { RecentIP } from '../types';

const HISTORY_KEY = 'ip-history';
const MAX_HISTORY_ITEMS = 5;

export const useIPHistory = () => {
  const [recentIPs, setRecentIPs] = useState<RecentIP[]>([]);

  useEffect(() => {
    const storedHistory = localStorage.getItem(HISTORY_KEY);
    if (storedHistory) {
      try {
        const parsed = JSON.parse(storedHistory);
        setRecentIPs(parsed);
      } catch (error) {
        console.error('Error parsing IP history:', error);
        // Reset history if corrupted
        localStorage.removeItem(HISTORY_KEY);
        setRecentIPs([]);
      }
    }
  }, []);

  const addToHistory = (ip: string, country?: string) => {
    // Don't add if it's already the most recent entry
    if (recentIPs.length > 0 && recentIPs[0].ip === ip) return;

    const newEntry: RecentIP = {
      ip,
      timestamp: Date.now(),
      country
    };

    const filtered = recentIPs.filter(item => item.ip !== ip);
    const updated = [newEntry, ...filtered].slice(0, MAX_HISTORY_ITEMS);
    
    setRecentIPs(updated);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  };

  const clearHistory = () => {
    setRecentIPs([]);
    localStorage.removeItem(HISTORY_KEY);
  };

  return { recentIPs, addToHistory, clearHistory };
};