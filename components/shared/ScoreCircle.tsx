
import React from 'react';

interface ScoreCircleProps {
    score: number;
}

const ScoreCircle: React.FC<ScoreCircleProps> = ({ score }) => {
    const radius = 30;
    const stroke = 6;
    const normalizedRadius = radius - stroke / 2;
    const circumference = 2 * Math.PI * normalizedRadius;
    const progress = score / 100;
    const strokeDashoffset = circumference * (1 - progress);

    const getStrokeColor = () => {
        if (score >= 80) return "#22c55e"; // green-500
        if (score >= 50) return "#f59e0b"; // amber-500
        return "#ef4444"; // red-500
    }

    return (
        <div className="relative w-20 h-20">
            <svg
                height="100%"
                width="100%"
                viewBox="0 0 72 72"
                className="transform -rotate-90"
            >
                <circle
                    cx="36"
                    cy="36"
                    r={normalizedRadius}
                    stroke="#374151" // gray-700
                    strokeWidth={stroke}
                    fill="transparent"
                />
                <circle
                    cx="36"
                    cy="36"
                    r={normalizedRadius}
                    stroke={getStrokeColor()}
                    strokeWidth={stroke}
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-semibold text-lg text-white">{score}</span>
                <span className="text-xs text-gray-400">/100</span>
            </div>
        </div>
    );
};

export default ScoreCircle;
