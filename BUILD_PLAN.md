# Step-by-Step Build Plan: Congress Trading Dashboard

## Overview
Build a React web application that fetches congressional trading data from QuiverQuant API, processes the data to calculate net positions by ticker, and displays the results in interactive pie charts.

## Step-by-Step Implementation Plan

### 1. Project Setup
- Initialize a new React project using `create-react-app` or `Vite`
- Install necessary dependencies:
  - `axios` or `fetch` for API calls
  - `recharts` or `react-chartjs-2` for pie charts
  - `dotenv` for environment variable management
- Create project folder structure:
  ```
  /src
    /components
    /services
    /utils
    /types
  ```

### 2. Environment Configuration
- Create `.env` file in the root directory
- Add `REACT_APP_QUIVER_TOKEN=your_token_here`
- Add `.env` to `.gitignore` to prevent committing sensitive data
- Create `.env.example` with placeholder token value

### 3. Type Definitions
- Create `src/types/index.ts` or `src/types/index.tsx`
- Define TypeScript interfaces/types for:
  - API response contract (matching the provided structure)
  - Processed ticker data structure:
    ```typescript
    {
      ticker: string,
      totalAmount: number,
      earliestDate: string,
      contributors: {
        name: string,
        amount: number,
        transaction: string // "Purchase" or "Sale"
      }[]
    }
    ```

### 4. API Service Layer
- Create `src/services/api.ts` or `src/services/quiverApi.ts`
- Implement function to fetch congressional trading data:
  - Use environment variable `REACT_APP_QUIVER_TOKEN` for Authorization header
  - Set up GET request with query parameters:
    - `version=V2`
    - `page=1`
    - `page_size=100`
    - `nonstock=false` (based on curl example)
  - Include headers:
    - `Accept: application/json`
    - `Authorization: Bearer ${token}`
- Handle API errors and loading states
- Return typed response data

### 5. Data Processing Logic
- Create `src/utils/processTradingData.ts`
- Implement function to process raw API response:
  - Iterate through each object in the response array
  - Group by `Ticker`
  - For each ticker:
    - Parse `Trade_Size_USD` (handle string format, may need to remove currency symbols)
    - Determine transaction type from `Transaction` field (Purchase vs Sale)
    - Sum purchases (positive values)
    - Subtract sales (negative values)
    - Track earliest `Traded` date
    - Collect unique `Name` values with their transaction types and amounts
  - Separate tickers into two groups:
    - Positive net positions (sum > 0)
    - Negative net positions (sum < 0)
  - For positive group: filter contributors to only include purchases
  - For negative group: filter contributors to only include sales
- Return processed data structure suitable for charting

### 6. React Components

#### 6.1 Main App Component
- Create `src/App.tsx` or `src/App.jsx`
- Set up state management:
  - `loading`: boolean for API call status
  - `error`: string for error messages
  - `positiveData`: array of positive ticker positions
  - `negativeData`: array of negative ticker positions
- Implement `useEffect` hook to:
  - Fetch data on component mount
  - Process data using utility function
  - Update state with processed results
- Render loading spinner/indicator while fetching
- Render error message if API call fails
- Render pie charts when data is loaded

#### 6.2 Pie Chart Component
- Create `src/components/PieChart.tsx` or `src/components/TickerPieChart.tsx`
- Accept props:
  - `data`: array of ticker data objects
  - `title`: string for chart title
  - `isPositive`: boolean to determine color scheme
- Configure pie chart with:
  - Interactive hover tooltips showing:
    - Ticker symbol
    - Total amount invested (formatted as currency)
    - Earliest traded date
    - List of contributor names (filtered by transaction type)
  - Color scheme (green tones for positive, red tones for negative)
  - Responsive sizing
- Use charting library (recharts or react-chartjs-2) to render

#### 6.3 Dashboard Layout Component
- Create `src/components/Dashboard.tsx` or `src/components/TradingDashboard.tsx`
- Layout structure:
  - Header with title
  - Conditional rendering:
    - If `negativeData.length > 0`: render both positive and negative pie charts side by side
    - Otherwise: render only positive pie chart
  - Responsive grid layout for charts

### 7. Styling
- Create `src/App.css` or use CSS-in-JS solution
- Style components for:
  - Clean, modern UI
  - Responsive design (mobile-friendly)
  - Chart containers with proper spacing
  - Loading and error states
- Consider using a UI library (Material-UI, Chakra UI, or Tailwind CSS) for faster development

### 8. Error Handling
- Implement error boundaries for React error handling
- Add try-catch blocks in API service
- Display user-friendly error messages
- Handle edge cases:
  - Empty API responses
  - Invalid data formats
  - Missing required fields

### 9. Testing Considerations
- Test API service with mock data
- Test data processing logic with sample responses
- Test component rendering with various data states
- Test edge cases (all positive, all negative, empty data)

### 10. Final Polish
- Add loading states and transitions
- Format currency values consistently
- Format dates in readable format
- Add accessibility features (ARIA labels, keyboard navigation)
- Optimize performance (memoization if needed)
- Add console logging for debugging (remove in production)

## Technical Decisions Needed

1. **Charting Library**: Choose between:
   - Recharts (React-native, good TypeScript support)
   - react-chartjs-2 (Popular, feature-rich)
   - Victory (Flexible, customizable)

2. **State Management**: 
   - Use React hooks (useState, useEffect) for simple state
   - Consider Context API if state needs to be shared across many components
   - Redux/Zustand only if complexity grows significantly

3. **Data Formatting**:
   - Determine how `Trade_Size_USD` is formatted (may need parsing)
   - Decide on currency display format (USD with commas, etc.)
   - Date format for display (MM/DD/YYYY vs ISO format)

4. **Transaction Type Detection**:
   - Clarify how to identify purchases vs sales from `Transaction` field
   - May need to check for keywords like "Purchase", "Sale", "Buy", "Sell"

## File Structure Summary
```
CongressTrades/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── BUILD_PLAN.md
└── src/
    ├── App.tsx
    ├── App.css
    ├── index.tsx
    ├── components/
    │   ├── PieChart.tsx
    │   └── Dashboard.tsx
    ├── services/
    │   └── quiverApi.ts
    ├── utils/
    │   └── processTradingData.ts
    └── types/
        └── index.ts
```

## Implementation Order
1. Project setup and dependencies
2. Type definitions
3. API service (test with console.log)
4. Data processing utility (test with mock data)
5. Basic App component with data fetching
6. Pie chart component
7. Dashboard layout
8. Styling and polish
9. Error handling and edge cases
10. Testing and refinement

