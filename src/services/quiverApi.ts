import axios from 'axios';
import { CongressTradingData } from '../types';

// Use proxy in development to avoid CORS issues
// The proxy is configured in src/setupProxy.js
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://api.quiverquant.com/beta/bulk/congresstrading'
  : '/api/beta/bulk/congresstrading';

export interface ApiResponse {
  data: CongressTradingData[];
  error?: string;
}

/**
 * Fetches congressional trading data from QuiverQuant API
 * @param page - Optional page number (default: 1)
 * @param pageSize - Optional page size (default: 100)
 * @returns Promise resolving to array of congressional trading records
 */
export async function fetchCongressTradingData(
  page: number = 1,
  pageSize: number = 100
): Promise<CongressTradingData[]> {
  const token = process.env.REACT_APP_QUIVER_TOKEN;

  if (!token) {
    console.error('Environment variable REACT_APP_QUIVER_TOKEN is not set');
    console.error('Make sure you have a .env file with REACT_APP_QUIVER_TOKEN=your_token');
    console.error('And restart the dev server after creating/editing .env');
    throw new Error('REACT_APP_QUIVER_TOKEN is not set in environment variables. Please check your .env file and restart the dev server.');
  }
  
  if (token === 'your_token_here' || token === 'your_actual_token_here') {
    throw new Error('Please replace the placeholder token in your .env file with your actual QuiverQuant API token');
  }

  try {
    const url = `${API_BASE_URL}?page=${page}&page_size=${pageSize}&version=V2&nonstock=false`;
    
    console.log('Making API request to:', url);
    console.log('Token present:', !!token);
    
    // Always send Authorization header - proxy will forward it in dev
    const response = await axios.get<CongressTradingData[]>(url, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('API response received:', response.status);
    return response.data;
  } catch (error) {
    console.error('API Error details:', error);
    
    if (axios.isAxiosError(error)) {
      if (error.response) {
        // Server responded with error status
        const status = error.response.status;
        const statusText = error.response.statusText;
        const data = error.response.data;
        throw new Error(
          `API Error: ${status} - ${statusText}${data ? ` - ${JSON.stringify(data)}` : ''}`
        );
      } else if (error.request) {
        // Request was made but no response received
        console.error('Request details:', error.request);
        throw new Error(
          `Network Error: Could not reach the API. This might be a CORS issue or the API is unreachable.`
        );
      } else {
        // Error setting up the request
        throw new Error(`Request setup error: ${error.message}`);
      }
    }
    throw new Error(`An unexpected error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

