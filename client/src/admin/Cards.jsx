import React, { useState, useEffect } from 'react';
import Loader from '../components/ReuseableComponents/Loader';
import { ShoppingCart, Settings, HelpCircle, User} from "lucide-react";

const MetricCard = ({ icon: Icon, title, value, pending, completed, active, inactive, bgColor = "bg-primary", error }) => {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm w-full max-w-xs md:max-w-sm lg:max-w-md">
      <div className="flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <div className={`${bgColor} rounded-lg p-2.5`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-slate-600 text-base">{title}</h3>
        </div>

        {error ? (
          <p className="text-red-500 text-base">{error}</p>
        ) : (
          <>
            <div className="mb-2">
              <p className="text-2xl font-bold text-slate-800">{value ?? "null"}</p>
            </div>
            <div className="flex items-center justify-between">
              {active !== undefined && (
                <div className="flex items-center gap-1 text-green-500 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  Active: {active}
                </div>
              )}
              {inactive !== undefined && (
                <div className="flex items-center gap-1 text-red-500 text-sm">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  Inactive: {inactive}
                </div>
              )}
              {pending !== undefined && (
                <div className="flex items-center gap-1 text-yellow-500 text-sm">
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  Pending: {pending}
                </div>
              )}
              {completed !== undefined && (
                <div className="flex items-center gap-1 text-blue-500 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  Completed: {completed}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const Cards = ({totalPotentialCustomers = "Null"}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('http://localhost:5000/api/v1/count');
        if (!response.ok) {
          throw new Error("Server Error or Internet Connection Issue");
        }
        const result = await response.json();
        setData(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mt-5">
      <MetricCard
        icon={ShoppingCart}
        title="Total Products"
        value={data ? (data.activeProductCount ?? 0) + (data.inActiveProductCount ?? 0) : "null"}
        active={data ? data.activeProductCount : "null"}
        inactive={data ? data.inActiveProductCount : "null"}
        bgColor="bg-primary"
        error={error}
      />
      <MetricCard
        icon={Settings}
        title="Total Category"
        value={data ? data.categoryCount : "null"}
        bgColor="bg-primary"
        error={error}
      />
      <MetricCard
        icon={HelpCircle}
        title="Total Quotations"
        value={data ? (data.pendingStatusQuotationCount ?? 0) + (data.completedStatusQuotationCount ?? 0) : "null"}
        pending={data ? data.pendingStatusQuotationCount : "null"}
        completed={data ? data.completedStatusQuotationCount : "null"}
        bgColor="bg-primary"
        error={error}
      />
      <MetricCard
        icon={User}
        title="Potential Customers"
        value={totalPotentialCustomers ?? "null"}
        bgColor="bg-primary"
        error={error}
      />
    </div>
  );
};

export default Cards;
