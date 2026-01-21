import React from 'react';
import { IPInfo, IPType } from '../types';
import { motion } from 'framer-motion';
import { Copy, CheckCircle2 } from 'lucide-react';
import IPTypeIndicator from './IPTypeIndicator';
import LocationMap from './LocationMap';

interface IPInfoCardProps {
  ipInfo: IPInfo;
  ipType: IPType;
}

const IPInfoCard: React.FC<IPInfoCardProps> = ({ ipInfo, ipType }) => {
  const [copied, setCopied] = React.useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  // Handle location data for the map
  const locationData = ipInfo.loc ? ipInfo.loc.split(',').map(Number) : null;
  const hasLocationData = locationData && locationData.length === 2 && !isNaN(locationData[0]) && !isNaN(locationData[1]);

  const renderInfoRow = (label: string, value: string | undefined, id: string) => {
    if (!value) return null;
    
    return (
      <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700 last:border-0">
        <span className="text-gray-600 dark:text-gray-400">{label}</span>
        <div className="flex items-center">
          <span className="text-gray-900 dark:text-gray-100 font-medium">{value}</span>
          <button
            onClick={() => copyToClipboard(value, id)}
            className="ml-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none"
            aria-label={`Copy ${label}`}
          >
            {copied === id ? <CheckCircle2 size={16} className="text-green-500" /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
              {ipInfo.ip}
              <span className="ml-2 px-2 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                {ipInfo.ipType}
              </span>
              {ipInfo.isPrivate && (
                <span className="ml-2 px-2 py-1 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
                  Private
                </span>
              )}
            </h2>
            {ipInfo.hostname && (
              <p className="text-gray-600 dark:text-gray-400 mt-1">{ipInfo.hostname}</p>
            )}
          </div>
          
          <button
            onClick={() => copyToClipboard(ipInfo.ip, 'ip')}
            className="flex items-center px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md transition-colors"
          >
            {copied === 'ip' ? (
              <>
                <CheckCircle2 size={16} className="mr-1.5 text-green-500" />
                Copied!
              </>
            ) : (
              <>
                <Copy size={16} className="mr-1.5" />
                Copy IP
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <IPTypeIndicator type={ipType} privacy={ipInfo.privacy} />
            
            <div className="mt-6 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium mb-3 text-gray-900 dark:text-white">Location Information</h3>
              {renderInfoRow('Country', ipInfo.country, 'country')}
              {renderInfoRow('Region', ipInfo.region, 'region')}
              {renderInfoRow('City', ipInfo.city, 'city')}
              {renderInfoRow('Postal Code', ipInfo.postal, 'postal')}
              {renderInfoRow('Timezone', ipInfo.timezone, 'timezone')}
              {renderInfoRow('Coordinates', ipInfo.loc, 'loc')}
            </div>
            
            <div className="mt-6 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium mb-3 text-gray-900 dark:text-white">Network Information</h3>
              {renderInfoRow('Organization', ipInfo.org, 'org')}
              {ipInfo.asn && renderInfoRow('ASN', ipInfo.asn.asn, 'asn')}
              {ipInfo.asn && renderInfoRow('ASN Name', ipInfo.asn.name, 'asn_name')}
              {ipInfo.asn && renderInfoRow('ASN Type', ipInfo.asn.type, 'asn_type')}
              {ipInfo.company && renderInfoRow('Company', ipInfo.company.name, 'company')}
              {ipInfo.company && renderInfoRow('Company Domain', ipInfo.company.domain, 'company_domain')}
            </div>
            
            {ipInfo.privacy && (
              <div className="mt-6 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium mb-3 text-gray-900 dark:text-white">Privacy Detection</h3>
                {renderInfoRow('VPN', ipInfo.privacy.vpn ? 'Yes' : 'No', 'vpn')}
                {renderInfoRow('Proxy', ipInfo.privacy.proxy ? 'Yes' : 'No', 'proxy')}
                {renderInfoRow('Tor', ipInfo.privacy.tor ? 'Yes' : 'No', 'tor')}
                {renderInfoRow('Relay', ipInfo.privacy.relay ? 'Yes' : 'No', 'relay')}
                {renderInfoRow('Hosting', ipInfo.privacy.hosting ? 'Yes' : 'No', 'hosting')}
                {renderInfoRow('Service', ipInfo.privacy.service, 'service')}
              </div>
            )}
          </div>
          
          <div>
            {hasLocationData ? (
              <LocationMap 
                latitude={locationData[0]} 
                longitude={locationData[1]} 
                city={ipInfo.city} 
                country={ipInfo.country}
              />
            ) : (
              <div className="h-[300px] flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400">Location data not available</p>
              </div>
            )}
            
            {ipInfo.abuse && (
              <div className="mt-6 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium mb-3 text-gray-900 dark:text-white">Abuse Contact</h3>
                {renderInfoRow('Name', ipInfo.abuse.name, 'abuse_name')}
                {renderInfoRow('Email', ipInfo.abuse.email, 'abuse_email')}
                {renderInfoRow('Phone', ipInfo.abuse.phone, 'abuse_phone')}
                {renderInfoRow('Network', ipInfo.abuse.network, 'abuse_network')}
                {renderInfoRow('Address', ipInfo.abuse.address, 'abuse_address')}
              </div>
            )}
            
            {ipInfo.domains && ipInfo.domains.total > 0 && (
              <div className="mt-6 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium mb-3 text-gray-900 dark:text-white">
                  Domains ({ipInfo.domains.total})
                </h3>
                <div className="max-h-40 overflow-y-auto custom-scrollbar">
                  <ul className="space-y-1">
                    {ipInfo.domains.domains.map((domain, index) => (
                      <li key={index} className="text-sm text-gray-700 dark:text-gray-300">
                        {domain}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default IPInfoCard;