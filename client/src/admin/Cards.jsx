import React from 'react';
import { ShoppingBag, Award, Backpack, DollarSign, ArrowUp, ArrowDown } from 'lucide-react';

const MetricCard = ({ icon: Icon, title, value, trend, period, textColor = 'text-slate-800' }) => {
  const isPositive = trend > 0;

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm w-full max-w-xs md:max-w-sm lg:max-w-md">
      
      <div className="flex flex-col">
        {/* Header with icon and title */}
        <div className="flex items-center justify-between mb-3">
          <div className="bg-orange-50 rounded-lg p-2.5">
            <Icon className="w-5 h-5 text-orange-500" />
          </div>
          <h3 className="text-slate-600 text-base">{title}</h3>
        </div>

        {/* Value */}
        <div className="mb-2">
          <p className={`text-2xl font-bold ${textColor}`}>{value}</p>
        </div>

        {/* Footer with trend and link */}
        <div className="flex items-center justify-between">
          {/* <div className="flex items-center gap-1">
            {isPositive ? (
              <ArrowUp className="w-3.5 h-3.5 text-green-500" />
            ) : (
              <ArrowDown className="w-3.5 h-3.5 text-red-500" />
            )}
            <span className={`text-sm ${isPositive ? "text-green-500" : "text-red-500"}`}>
              {Math.abs(trend)}%
            </span>
            <span className="text-slate-600 text-sm">
              Last {period}
            </span>
          </div> */}
          {/* <button className="text-slate-600 hover:text-slate-800 text-sm">
            View More
          </button> */}
        </div>
      </div>
    </div>
  );
};


const Cards = () => {
  const metrics = [
    {
      icon: ShoppingBag,
      title: "Total Orders",
      value: "13,647",
      trend: 2.3,
      period: "Week"
    },
    {
      icon: Award,
      title: "New Leads",
      value: "9,526",
      trend: 8.1,
      period: "Month"
    },
    {
      icon: Backpack,
      title: "Deals",
      value: "976",
      trend: -0.3,
      period: "Month"
    },
    {
      icon: DollarSign,
      title: "Booked Revenue",
      value: "$123.6k",
      trend: -10.6,
      period: "Month",
      textColor: "text-slate-900"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mt-5">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </div>
  );
};

export default Cards;