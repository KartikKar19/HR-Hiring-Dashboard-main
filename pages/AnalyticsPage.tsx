
import React, { useContext } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AppContext } from '../context/AppContext';

const AnalyticsPage: React.FC = () => {
  const { resumes } = useContext(AppContext);

  const scoreData = resumes.map(r => ({
    name: r.jobTitle.substring(0, 15) || 'Resume',
    score: r.feedback?.overallScore || 0,
    ats: r.feedback?.ATS?.score || 0,
  }));

  const scoreDistribution = [
    { name: 'Needs Improvement (0-49)', value: resumes.filter(r => r.feedback.overallScore < 50).length },
    { name: 'Good (50-79)', value: resumes.filter(r => r.feedback.overallScore >= 50 && r.feedback.overallScore < 80).length },
    { name: 'Excellent (80+)', value: resumes.filter(r => r.feedback.overallScore >= 80).length },
  ].filter(d => d.value > 0);

  const COLORS = ['#FF8042', '#FFBB28', '#00C49F'];

  return (
    <div className="container mx-auto px-4 py-8 pt-24 text-white">
      <h1 className="text-4xl font-bold mb-8 text-center">Analytics Dashboard</h1>
      
      {resumes.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/50 p-6 rounded-xl border border-white/10 shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Overall Score per Application</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={scoreData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4b5563' }}
                  labelStyle={{ color: '#d1d5db' }}
                />
                <Legend wrapperStyle={{ color: '#d1d5db' }} />
                <Bar dataKey="score" fill="#8884d8" name="Overall Score" />
                <Bar dataKey="ats" fill="#82ca9d" name="ATS Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-gray-800/50 p-6 rounded-xl border border-white/10 shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Score Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={scoreDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {scoreDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4b5563' }}
                />
                 <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-800/30 rounded-xl">
          <h2 className="text-2xl font-semibold text-gray-300">No Data Available</h2>
          <p className="mt-2 text-gray-400">Scan a resume to see your analytics.</p>
        </div>
      )}
    </div>
  );
};

export default AnalyticsPage;
