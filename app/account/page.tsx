'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface AccountData {
  success: boolean;
  data: unknown;
  timestamp: string;
  error?: string;
  details?: string;
}

export default function AccountPage() {
  const [accountData, setAccountData] = useState<AccountData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAccountData();
  }, []);

  const fetchAccountData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/account');
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.details || data.error || 'Failed to fetch account data');
      }
      
      setAccountData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
            ← Back to Home
          </Link>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Account & API Usage</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Account Information & Daily Limits</h2>
          
          {loading && (
            <div className="text-blue-600">Loading account data...</div>
          )}
          
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              <strong>Error:</strong> {error}
            </div>
          )}
          
          {accountData && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                <strong>Success:</strong> {accountData.success ? 'Yes' : 'No'}
              </div>
              
              <div>
                <strong>Timestamp:</strong> {accountData.timestamp}
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Account Details:</h3>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded text-sm overflow-x-auto">
                  {JSON.stringify(accountData, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
        
        <button 
          onClick={fetchAccountData}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Refresh Data
        </button>
      </div>
    </div>
  );
}
