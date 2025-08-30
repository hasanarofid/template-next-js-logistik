import React from 'react';

interface ChartBarProps {
  data: number[];
  labels?: string[];
  color?: string;
  height?: number;
  className?: string;
}

const ChartBar: React.FC<ChartBarProps> = ({ 
  data, 
  labels = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
  color = '#8b5cf6', 
  height = 200,
  className = ''
}) => {
  const maxValue = Math.max(...data);
  const total = data.reduce((sum, val) => sum + val, 0);
  const average = Math.round(total / data.length);
  
  return (
    <div className={`relative ${className}`} style={{ height }}>
      {/* Summary stats */}
      <div className="flex justify-between items-center mb-4 text-sm">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-gray-500">Total: </span>
            <span className="font-semibold text-gray-900">{total}</span>
          </div>
          <div>
            <span className="text-gray-500">Rata-rata: </span>
            <span className="font-semibold text-gray-900">{average}</span>
          </div>
        </div>
        <div>
          <span className="text-gray-500">Tertinggi: </span>
          <span className="font-semibold text-gray-900">{maxValue}</span>
        </div>
      </div>
      
      <div className="flex items-end justify-between h-full gap-1">
        {data.map((value, index) => {
          const barHeight = (value / maxValue) * 100;
          const isHighest = value === maxValue;
          
          return (
            <div key={index} className="flex flex-col items-center flex-1 group">
              {/* Value on top */}
              <div className="mb-2 text-xs font-medium text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity">
                {value}
              </div>
              
              {/* Bar */}
              <div 
                className={`w-full rounded-t-lg transition-all duration-300 hover:opacity-80 relative ${
                  isHighest ? 'ring-2 ring-offset-2 ring-blue-400' : ''
                }`}
                style={{ 
                  height: `${barHeight}%`,
                  backgroundColor: isHighest ? '#3b82f6' : color,
                  minHeight: '8px'
                }}
              >
                {/* Bar label inside */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {value}
                  </span>
                </div>
              </div>
              
              {/* Day label */}
              <span className="text-xs text-gray-500 mt-2 font-medium">{labels[index]}</span>
              
              {/* Percentage */}
              <span className="text-xs text-gray-400 mt-1">
                {Math.round((value / total) * 100)}%
              </span>
            </div>
          );
        })}
      </div>
      
      {/* Y-axis grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        {[0, 25, 50, 75, 100].map((percent) => (
          <div
            key={percent}
            className="absolute w-full border-t border-gray-100"
            style={{ top: `${100 - percent}%` }}
          />
        ))}
      </div>
    </div>
  );
};

export default ChartBar;
