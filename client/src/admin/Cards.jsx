import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/LoaderAdmin";
import { ShoppingCart, Settings, HelpCircle, User, Layers } from "lucide-react";
import config from "../config/config";

const MetricCard = ({
  icon: Icon,
  title,
  value,
  items = [], // Array of { label: string, count: number }
  bgColor = "bg-primary",
  error,
}) => {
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
            <div className="mb-2 flex justify-end">
              <p className="text-2xl font-bold text-slate-800">
                {value ?? "null"}
              </p>
            </div>
            <div className="flex flex-col gap-1">
              {items.map(({ label, count }, index) => (
                <div key={index} className="flex items-center gap-1 text-sm">
                  <div className="w-2 h-2 rounded-full bg-gray-400" />
                  {label}: {count}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const Cards = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${config.baseUrl}/api/v1/count`);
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

  // Count catalogs and quotations based on the source field
  const catalogCount =
    data?.potentialCustomers?.filter(
      (customer) => customer.source === "catalog"
    ).length || 0;

  const quotationCount =
    data?.potentialCustomers?.filter(
      (customer) => customer.source === "quotation"
    ).length || 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mt-5">
      <MetricCard
        icon={ShoppingCart}
        title="Total Products"
        value={
          data
            ? (data.activeProductCount ?? 0) + (data.inActiveProductCount ?? 0)
            : "null"
        }
        active={data ? data.activeProductCount : "null"}
        inactive={data ? data.inActiveProductCount : "null"}
        bgColor="bg-primary"
        error={error}
      />
      <MetricCard
        icon={Layers}
        title="Total Categories"
        value={data ? data.categoryCount : "null"}
        bgColor="bg-primary"
        error={error}
      />
      <MetricCard
        icon={HelpCircle}
        title="Total Quotations"
        value={
          data
            ? (data.pendingStatusQuotationCount ?? 0) +
              (data.completedStatusQuotationCount ?? 0)
            : "null"
        }
        pending={data ? data.pendingStatusQuotationCount : "null"}
        completed={data ? data.completedStatusQuotationCount : "null"}
        bgColor="bg-primary"
        error={error}
      />
      <MetricCard
        icon={User}
        title="Potential Customers"
        value={data ? data.potentialCustomerCount : "null"}
        bgColor="bg-primary"
        error={error}
        items={[
          { label: "Quotation", count: quotationCount },
          { label: "Catalog", count: catalogCount },
        ]}
      />
    </div>
  );
};

export default Cards;
