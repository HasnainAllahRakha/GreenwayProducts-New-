import React from "react";

const Tables = () => {
  const orders = [
    {
      id: "#RB5625",
      date: "29 April 2024",
      product: "laptop",
      customerName: "Anna M. Hines",
      email: "anna.hines@mail.com",
      phone: "(+1)-555-1564-261",
      address: "Burr Ridge/Illinois",
      paymentType: "Credit Card",
      status: "Completed",
    },
    {
      id: "#RB9652",
      date: "25 April 2024",
      product: "camera",
      customerName: "Judith H. Fritsche",
      email: "judith.fritsche.com",
      phone: "(+57)-305-5579-759",
      address: "SULLIVAN/Kentucky",
      paymentType: "Credit Card",
      status: "Completed",
    },
    {
      id: "#RB5984",
      date: "25 April 2024",
      product: "watch",
      customerName: "Peter T. Smith",
      email: "peter.smith@mail.com",
      phone: "(+33)-655-5187-93",
      address: "Yreka/California",
      paymentType: "Pay Pal",
      status: "Completed",
    },
    {
      id: "#RB3625",
      date: "21 April 2024",
      product: "phone",
      customerName: "Emmanuel J. Delcid",
      email: "emmanuel.delcid@mail.com",
      phone: "(+30)-693-5553-637",
      address: "Atlanta/Georgia",
      paymentType: "Pay Pal",
      status: "Processing",
    },
    {
      id: "#RB8652",
      date: "18 April 2024",
      product: "tablet",
      customerName: "William J. Cook",
      email: "william.cook@mail.com",
      phone: "(+91)-855-5446-150",
      address: "Rosenberg/Texas",
      paymentType: "Credit Card",
      status: "Processing",
    },
  ];

  const ProductIcon = ({ type }) => {
    const iconClass = "w-8 h-8 bg-gray-100 p-1 rounded";

    return (
      <div className={iconClass}>
        {type === "laptop" && (
          <svg
            className="w-full h-full"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12z" />
          </svg>
        )}
        {/* Other icons here */}
      </div>
    );
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
          Recent Orders
        </h2>
        <button className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors">
          + Create Order
        </button>
      </div>

      {/* Table container */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[900px] text-sm sm:text-base">
          {" "}
          {/* Minimum width added */}
          <thead>
            <tr className="text-left text-gray-500 border-b text-[12px]">
              <th className="pb-4 font-medium">Order ID.</th>
              <th className="pb-4 font-medium">Date</th>
              <th className="pb-4 font-medium">Product</th>
              <th className="pb-4 font-medium">Customer Name</th>
              <th className="pb-4 font-medium">Email ID</th>
              <th className="pb-4 font-medium">Phone No.</th>
              <th className="pb-4 font-medium">Address</th>
              <th className="pb-4 font-medium">Payment Type</th>
              <th className="pb-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-100 text-[12px]"
              >
                <td className="py-4 text-blue-600">{order.id}</td>
                <td className="py-4 text-gray-600">{order.date}</td>
                <td className="py-4">
                  <ProductIcon type={order.product} />
                </td>
                <td className="py-4 text-gray-600">{order.customerName}</td>
                <td className="py-4 text-gray-600">{order.email}</td>
                <td className="py-4 text-gray-600">{order.phone}</td>
                <td className="py-4 text-gray-600">{order.address}</td>
                <td className="py-4 text-gray-600">{order.paymentType}</td>
                <td className="py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-sm ${
                      order.status === "Completed"
                        ? "bg-green-100 text-green-600"
                        : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
        <div className="text-gray-500">Showing 5 of 90,521 orders</div>
        <div className="flex gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded border text-gray-500">
            ←
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-orange-500 text-white">
            1
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded border text-gray-500">
            2
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded border text-gray-500">
            3
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded border text-gray-500">
            →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tables;
