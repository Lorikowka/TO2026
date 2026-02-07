import React, { JSX } from 'react';

interface ResultCardProps {
  title: string;
  content: string | JSX.Element;
}

const ResultCard: React.FC<ResultCardProps> = ({ title, content }) => {
  return (
    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p>{content}</p>
    </div>
  );
};

export default ResultCard;