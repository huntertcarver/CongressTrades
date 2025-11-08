import axios from 'axios';
import { LiveTradingData } from '../types';

// Use proxy in development to avoid CORS issues
const LIVE_API_URL = process.env.NODE_ENV === 'production' 
  ? 'https://api.quiverquant.com/beta/live/congresstrading'
  : '/api/beta/live/congresstrading';

/**
 * Fetches live congressional trading data from QuiverQuant API
 * @returns Promise resolving to array of live congressional trading records
 */
export async function fetchLiveTradingData(): Promise<LiveTradingData[]> {
  const token = process.env.REACT_APP_QUIVER_TOKEN;

  if (!token) {
    console.error('Environment variable REACT_APP_QUIVER_TOKEN is not set');
    throw new Error('REACT_APP_QUIVER_TOKEN is not set in environment variables. Please check your .env file and restart the dev server.');
  }
  
  if (token === 'your_token_here' || token === 'your_actual_token_here') {
    throw new Error('Please replace the placeholder token in your .env file with your actual QuiverQuant API token');
  }

  try {
    console.log('Making Live API request to:', LIVE_API_URL);
    
    const response = await axios.get<LiveTradingData[]>(LIVE_API_URL, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('Live API response received:', response.status);
    return response.data;
  } catch (error) {
    console.error('Live API Error details:', error);
    
    if (axios.isAxiosError(error)) {
      if (error.response) {
        const status = error.response.status;
        const statusText = error.response.statusText;
        const data = error.response.data;
        throw new Error(
          `Live API Error: ${status} - ${statusText}${data ? ` - ${JSON.stringify(data)}` : ''}`
        );
      } else if (error.request) {
        console.error('Request details:', error.request);
        throw new Error(
          `Network Error: Could not reach the Live API. This might be a CORS issue or the API is unreachable.`
        );
      } else {
        throw new Error(`Request setup error: ${error.message}`);
      }
    }
    throw new Error(`An unexpected error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

