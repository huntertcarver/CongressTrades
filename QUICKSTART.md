# Quick Start Guide

## Prerequisites
- Node.js (v14 or higher) installed
- QuiverQuant API token

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file in the root directory:
```bash
REACT_APP_QUIVER_TOKEN=your_actual_token_here
```

Replace `your_actual_token_here` with your actual QuiverQuant API token.

### 3. Start the Application
```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`.

## What to Expect

1. **Loading State**: You'll see a loading spinner while data is being fetched
2. **Charts**: Once loaded, you'll see:
   - **Positive Net Positions Chart**: Shows tickers with positive net positions (purchases > sales)
   - **Negative Net Positions Chart**: Shows tickers with negative net positions (sales > purchases), if any exist
3. **Interactive Tooltips**: Hover over any pie slice to see:
   - Ticker symbol
   - Total amount (USD)
   - Earliest trade date
   - List of contributor names

## Troubleshooting

### "REACT_APP_QUIVER_TOKEN is not set"
- Make sure you created a `.env` file (not `.env.example`)
- Verify the token is set correctly: `REACT_APP_QUIVER_TOKEN=your_token`
- Restart the dev server after creating/editing `.env`

### API Errors
- Verify your token is valid
- Check your internet connection
- Check browser console for detailed error messages

### No Charts Displayed
- Check browser console for errors
- Verify API returned data successfully
- Ensure at least some records have valid tickers

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

