import React from 'react';

interface ChartDonutProps {
  data: { label: string; value: number; color: string }[];
  size?: number;
  className?: string;
}

const ChartDonut: React.FC<ChartDonutProps> = ({ 
  data, 
  size = 200,
  className = ''
}) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const radius = size / 2 - 10;
  const strokeWidth = 20;
  
  let currentAngle = -90; // Start from top
  
  const paths = data.map((item, index) => {
    const percentage = (item.value / total) * 100;
    const angle = (percentage / 100) * 360;
    
    const x1 = radius * Math.cos((currentAngle * Math.PI) / 180);
    const y1 = radius * Math.sin((currentAngle * Math.PI) / 180);
    const x2 = radius * Math.cos(((currentAngle + angle) * Math.PI) / 180);
    const y2 = radius * Math.sin(((currentAngle + angle) * Math.PI) / 180);
    
    const largeArcFlag = angle > 180 ? 1 : 0;
    
    const pathData = [
      `M ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
    ].join(' ');
    
    currentAngle += angle;
    
    return {
      path: pathData,
      color: item.color,
      percentage,
      label: item.label,
      value: item.value
    };
  });

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <g transform={`translate(${size / 2}, ${size / 2})`}>
            {paths.map((path, index) => (
              <path
                key={index}
                d={path.path}
                stroke={path.color}
                strokeWidth={strokeWidth}
                fill="none"
                strokeLinecap="round"
                className="transition-all duration-300 hover:stroke-width-6"
              />
            ))}
          </g>
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{total}</div>
            <div className="text-sm text-gray-500">Total</div>
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="ml-6 space-y-2">
        {paths.map((path, index) => (
          <div key={index} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: path.color }}
            />
            <span className="text-sm text-gray-700">{path.label}</span>
            <span className="text-sm font-medium text-gray-900">
              {path.value} ({path.percentage.toFixed(1)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChartDonut;
