import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp } from 'lucide-react';

/**
 * AttemptsChart Component
 * Visualizes login attempts data using bar and pie charts
 */
const AttemptsChart = ({ attempts }) => {
  // Prepare data for charts
  const successCount = attempts.filter(a => a.success).length;
  const failureCount = attempts.filter(a => !a.success).length;

  const pieData = [
    { name: 'Successful', value: successCount, color: '#00ff88' },
    { name: 'Failed', value: failureCount, color: '#ff0055' },
  ];

  // Group attempts by hour for timeline
  const getHourlyData = () => {
    const hourlyMap = {};
    attempts.forEach(attempt => {
      const date = new Date(attempt.timestamp);
      const hour = date.getHours();
      const key = `${hour}:00`;
      
      if (!hourlyMap[key]) {
        hourlyMap[key] = { time: key, successful: 0, failed: 0 };
      }
      
      if (attempt.success) {
        hourlyMap[key].successful++;
      } else {
        hourlyMap[key].failed++;
      }
    });

    return Object.values(hourlyMap).slice(-12); // Last 12 hours
  };

  const timelineData = getHourlyData();

  // Custom tooltip styling
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-cyber-surface border border-cyber-border rounded-lg p-3 shadow-lg">
          <p className="text-xs font-mono text-gray-400 mb-2">{payload[0].payload.time}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm font-mono" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (attempts.length === 0) {
    return (
      <div className="cyber-card text-center py-12">
        <TrendingUp className="w-12 h-12 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-500 font-mono text-sm">No data available yet</p>
        <p className="text-gray-600 font-mono text-xs mt-2">Login attempts will appear here</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Success vs Failure Pie Chart */}
      <div className="cyber-card">
        <h3 className="font-display font-bold text-cyber-primary mb-4 tracking-wider">
          SUCCESS RATE ANALYSIS
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-cyber-primary"></div>
            <span className="text-xs font-mono text-gray-400">Successful: {successCount}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-cyber-danger"></div>
            <span className="text-xs font-mono text-gray-400">Failed: {failureCount}</span>
          </div>
        </div>
      </div>

      {/* Timeline Bar Chart */}
      {timelineData.length > 0 && (
        <div className="cyber-card">
          <h3 className="font-display font-bold text-cyber-primary mb-4 tracking-wider">
            ATTEMPTS TIMELINE
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={timelineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis 
                dataKey="time" 
                stroke="#6b7280" 
                style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }}
              />
              <YAxis 
                stroke="#6b7280" 
                style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }}
              />
              <Bar dataKey="successful" fill="#00ff88" name="Successful" />
              <Bar dataKey="failed" fill="#ff0055" name="Failed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default AttemptsChart;
