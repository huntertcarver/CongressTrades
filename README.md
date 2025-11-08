# Congressional Trading Dashboard

A React web application that visualizes congressional trading data from the QuiverQuant API. The application displays interactive pie charts showing net positions by ticker, separated into positive and negative positions.

## Features

- Fetches congressional trading data from QuiverQuant API
- Processes and aggregates trading data by ticker
- Displays interactive pie charts for positive and negative net positions
- Hover tooltips showing ticker symbol, total amount, earliest trade date, and contributors
- Responsive design with modern UI

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- QuiverQuant API token

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your QuiverQuant API token:

```
REACT_APP_QUIVER_TOKEN=your_actual_token_here
```

**Important:** Never commit your `.env` file to version control. It's already included in `.gitignore`.

### 3. Start the Development Server

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

## Usage

1. **View Positive Positions**: The first pie chart (if available) shows tickers with positive net positions, displaying only contributors who made purchases.

2. **View Negative Positions**: The second pie chart (if available) shows tickers with negative net positions due to sales exceeding purchases, displaying only contributors who made sales.

3. **Interactive Tooltips**: Hover over any section of a pie chart to see:
   - Ticker symbol
   - Total amount invested (formatted as USD)
   - Earliest trade date
   - List of contributor names

4. **Refresh Data**: Click the "Refresh Data" button in the header to fetch the latest data from the API.

## How It Works

### Data Processing

- The application fetches data from the QuiverQuant API with the following parameters:
  - `version`: V2
  - `page`: 1
  - `page_size`: 100
  - `nonstock`: false

- Trade size ranges (e.g., "$1,001 - $15,000") are converted to numeric values using the midpoint of the range.

- Data is grouped by ticker, and transactions are processed:
  - **Purchases** add to the total
  - **Sales** subtract from the total

- Tickers are separated into:
  - **Positive data**: Net position > 0 (only shows purchasers)
  - **Negative data**: Net position < 0 (only shows sellers)

### Architecture

- **Context API**: Manages global state for trading data
- **Services**: API calls are handled in `src/services/quiverApi.ts`
- **Utils**: Data processing logic in `src/utils/processTradingData.ts`
- **Components**: Reusable React components with TypeScript

## Project Structure

```
CongressTrades/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx
│   │   ├── Dashboard.css
│   │   └── PieChart.tsx
│   ├── context/
│   │   └── TradingContext.tsx
│   ├── services/
│   │   └── quiverApi.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── processTradingData.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.tsx
│   └── index.css
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Building for Production

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build` folder that you can deploy to any static hosting service.

## Troubleshooting

### API Token Error

If you see an error about the API token:
- Ensure `.env` file exists in the root directory
- Verify `REACT_APP_QUIVER_TOKEN` is set correctly
- Restart the development server after changing `.env`

### No Data Displayed

- Check browser console for API errors
- Verify your API token is valid
- Ensure the API endpoint is accessible

### Chart Not Rendering

- Check that Chart.js dependencies are installed
- Verify data is being processed correctly (check browser console)

## Technologies Used

- React 19
- TypeScript
- react-chartjs-2 (Chart.js)
- Axios
- Context API

## License

ISC

