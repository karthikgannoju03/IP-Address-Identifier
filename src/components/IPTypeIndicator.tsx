import React from 'react';
import { Shield, ShieldAlert, ShieldCheck, Network } from 'lucide-react';
import { IPType } from '../types';
import { motion } from 'framer-motion';

interface IPTypeIndicatorProps {
  type: IPType;
  privacy?: {
    vpn: boolean;
    proxy: boolean;
    tor: boolean;
    relay: boolean;
    hosting: boolean;
    service?: string;
  };
}

const IPTypeIndicator: React.FC<IPTypeIndicatorProps> = ({ type, privacy }) => {
  const getNetworkTypes = () => {
    if (!privacy) return [];
    
    const types = [];
    if (privacy.tor) types.push('Tor Network');
    if (privacy.vpn) types.push('VPN');
    if (privacy.proxy) types.push('Proxy');
    if (privacy.relay) types.push('Relay');
    if (privacy.hosting) types.push('Hosting');
    if (privacy.service) types.push(privacy.service);
    
    return types;
  };

  const networkTypes = getNetworkTypes();
  
  const typeConfig = {
    normal: {
      icon: <ShieldCheck size={24} />,
      color: 'text-normal',
      bgColor: 'bg-normal/10',
      borderColor: 'border-normal/20',
      label: 'Normal IP',
      description: networkTypes.length === 0 
        ? 'This appears to be a standard residential or business IP address with no detected suspicious activity.'
        : 'This IP shows some network characteristics worth noting:'
    },
    anonymous: {
      icon: <Shield size={24} />,
      color: 'text-anonymous',
      bgColor: 'bg-anonymous/10',
      borderColor: 'border-anonymous/20',
      label: 'Anonymous IP',
      description: 'This IP is associated with anonymous services:'
    },
    tor: {
      icon: <ShieldAlert size={24} />,
      color: 'text-tor',
      bgColor: 'bg-tor/10',
      borderColor: 'border-tor/20',
      label: 'Tor Exit Node',
      description: 'This IP is confirmed to be a Tor exit node with additional characteristics:'
    },
    unknown: {
      icon: <Network size={24} />,
      color: 'text-gray-500',
      bgColor: 'bg-gray-100 dark:bg-gray-800',
      borderColor: 'border-gray-200 dark:border-gray-700',
      label: 'Unknown Type',
      description: 'Unable to determine the exact nature of this IP address.'
    }
  };

  const config = typeConfig[type];

  return (
    <motion.div 
      className={`flex flex-col p-4 rounded-lg border ${config.bgColor} ${config.borderColor}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center mb-3">
        <div className={`mr-3 ${config.color}`}>
          {config.icon}
        </div>
        <div>
          <h3 className={`font-medium ${config.color}`}>{config.label}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">{config.description}</p>
        </div>
      </div>

      {networkTypes.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {networkTypes.map((netType, index) => (
            <span
              key={index}
              className={`px-2 py-1 text-xs font-medium rounded-full 
                ${type === 'tor' ? 'bg-tor/20 text-tor' : 
                type === 'anonymous' ? 'bg-anonymous/20 text-anonymous' : 
                'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
            >
              {netType}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default IPTypeIndicator;