import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface RevenueCardProps {
  title: string;
  amount: string;
  change: number;
  changeType: 'increase' | 'decrease';
  period: string;
  data: number[];
  color?: string;
}

const RevenueCard: React.FC<RevenueCardProps> = ({
  title,
  amount,
  change,
  changeType,
  period,
  data,
  color = '#8b5cf6'
}) => {
  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const range = maxValue - minValue;
  
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - ((value - minValue) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">{period}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">{amount}</p>
          <div className="flex items-center gap-1 mt-1">
            {changeType === 'increase' ? (
              <TrendingUp size={16} className="text-success-600" />
            ) : (
              <TrendingDown size={16} className="text-danger-600" />
            )}
            <span className={`text-sm font-medium ${
              changeType === 'increase' ? 'text-success-600' : 'text-danger-600'
            }`}>
              {changeType === 'increase' ? '+' : '-'}{Math.abs(change)}%
            </span>
          </div>
        </div>
      </div>
      
      {/* Mini chart */}
      <div className="h-16 relative">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0"
        >
          {/* Area fill */}
          <path
            d={`M 0,100 L ${points} L 100,100 Z`}
            fill={`url(#mini-gradient-${color.replace('#', '')})`}
            opacity="0.2"
          />
          
          {/* Line */}
          <path
            d={`M ${points}`}
            stroke={color}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Gradient definition */}
          <defs>
            <linearGradient id={`mini-gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.6" />
              <stop offset="100%" stopColor={color} stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default RevenueCard;
