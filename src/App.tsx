import React, { useState, useEffect } from 'react';
import { getCurrentIPInfo, getIPInfo, determineIPType } from './services/ipService';
import { IPInfo, IPType } from './types';
import { useIPHistory } from './hooks/useIPHistory';
import { ThemeProvider } from './context/ThemeContext';

// Components
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import IPInfoCard from './components/IPInfoCard';
import RecentSearches from './components/RecentSearches';
import Footer from './components/Footer';
import { AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [ipInfo, setIpInfo] = useState<IPInfo | null>(null);
  const [ipType, setIpType] = useState<IPType>('unknown');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { recentIPs, addToHistory, clearHistory } = useIPHistory();

  // Load current user's IP on first render
  useEffect(() => {
    fetchCurrentIP();
  }, []);

  const fetchCurrentIP = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getCurrentIPInfo();
      setIpInfo(data);
      const type = determineIPType(data);
      setIpType(type);
      
      // Add to history
      addToHistory(data.ip, data.country);
    } catch (err) {
      setError('Unable to fetch your IP information. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (ip: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getIPInfo(ip);
      setIpInfo(data);
      const type = determineIPType(data);
      setIpType(type);
      
      // Add to history
      addToHistory(data.ip, data.country);
    } catch (err) {
      setError(`Unable to fetch information for IP: ${ip}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Header />
        
        <main className="flex-grow container mx-auto px-4 py-8">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              IP Address Intelligence
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Get comprehensive information about any IP address, including geolocation,
              network details, and privacy detection.
            </p>
          </motion.div>
          
          <SearchBar onSearch={handleSearch} isLoading={loading} />
          
          <RecentSearches 
            recentIPs={recentIPs} 
            onSelect={handleSearch} 
            onClear={clearHistory} 
          />
          
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 size={36} className="animate-spin text-primary-500" />
            </div>
          ) : error ? (
            <motion.div
              className="max-w-xl mx-auto bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <AlertCircle size={20} className="mt-0.5 mr-3 text-red-600 dark:text-red-400" />
              <div>
                <h3 className="font-medium text-red-800 dark:text-red-400">Error</h3>
                <p className="text-red-700 dark:text-red-300 mt-1">{error}</p>
              </div>
            </motion.div>
          ) : ipInfo ? (
            <IPInfoCard ipInfo={ipInfo} ipType={ipType} />
          ) : null}
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;