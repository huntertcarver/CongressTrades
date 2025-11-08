import React from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { ProcessedTickerData } from '../types';

ChartJS.register(ArcElement, Tooltip, Legend);

interface PieChartProps {
  data: ProcessedTickerData[];
  title: string;
  isPositive: boolean;
  showParticipantCount?: boolean;
}

const PieChart: React.FC<PieChartProps> = ({ data, title, isPositive, showParticipantCount = false }) => {
  // Generate colors based on positive/negative with gold theme
  const generateColors = (count: number): string[] => {
    const colors: string[] = [];
    
    if (isPositive) {
      // Gold gradient for positive
      const goldShades = [
        '#d4af37', // Gold
        '#f4d03f', // Light gold
        '#d4af37', // Gold
        '#b8941f', // Dark gold
        '#f7dc6f', // Pale gold
        '#c9a961', // Muted gold
        '#e8c547', // Bright gold
        '#a67c00', // Deep gold
      ];
      
      for (let i = 0; i < count; i++) {
        colors.push(goldShades[i % goldShades.length]);
      }
    } else {
      // Complementary colors for negative (deep reds/burgundies)
      const negativeShades = [
        '#8b4513', // Saddle brown
        '#a0522d', // Sienna
        '#cd853f', // Peru
        '#b8860b', // Dark goldenrod
        '#daa520', // Goldenrod
        '#bc8f8f', // Rosy brown
        '#a0522d', // Sienna
        '#8b7355', // Dark khaki
      ];
      
      for (let i = 0; i < count; i++) {
        colors.push(negativeShades[i % negativeShades.length]);
      }
    }

    return colors;
  };

  const chartData = {
    labels: data.map((item) => item.ticker),
    datasets: [
      {
        label: showParticipantCount ? 'Participant Count' : 'Trade Amount (USD)',
        data: showParticipantCount 
          ? data.map((item) => item.participantCount)
          : data.map((item) => Math.abs(item.totalAmount)),
        backgroundColor: generateColors(data.length),
        borderColor: '#f5f5f0',
        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          font: {
            size: 12,
            weight: 500,
          },
          color: '#1a1a1a',
          padding: 12,
        },
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            const index = context.dataIndex;
            const tickerData = data[index];
            const label = tickerData.ticker;
            
            if (showParticipantCount) {
              const count = tickerData.participantCount;
              return `${label}: ${count} ${count === 1 ? 'participant' : 'participants'}`;
            } else {
              const value = `$${Math.abs(tickerData.totalAmount).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`;
              return `${label}: ${value}`;
            }
          },
          afterLabel: function (context: any) {
            const index = context.dataIndex;
            const tickerData = data[index];
            const date = new Date(tickerData.earliestDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            });
            const contributors = tickerData.contributors
              .map((c) => c.name)
              .join(', ');
            
            if (showParticipantCount) {
              return [
                `Total Participants: ${tickerData.participantCount}`,
                `Earliest Trade: ${date}`,
                `Contributors: ${contributors || 'N/A'}`,
              ];
            } else {
              return [
                `Earliest Trade: ${date}`,
                `Contributors: ${contributors || 'N/A'}`,
              ];
            }
          },
        },
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 20,
          weight: 'bold' as const,
        },
        color: '#1a1a1a',
        padding: {
          top: 10,
          bottom: 20,
        },
      },
    },
  };

  if (data.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p>No data available for {title.toLowerCase()}</p>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', maxWidth: '600px', margin: '0 auto' }}>
      <Pie data={chartData} options={options} />
    </div>
  );
};

export default PieChart;

