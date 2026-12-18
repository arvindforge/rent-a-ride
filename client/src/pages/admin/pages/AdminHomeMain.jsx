import { LineChart, Button, Pie, Stacked } from "../components";
import { vehiclesDB, usersDB, bookingsDB } from "../../../data/staticData";
import { MdOutlineSupervisorAccount, MdDirectionsCar } from "react-icons/md";
import { BsBoxSeam } from "react-icons/bs";
import { FiBarChart } from "react-icons/fi";

const AdminHomeMain = () => {
  const totalUsers = usersDB.filter((u) => u.isUser).length;
  const totalVehicles = vehiclesDB.filter((v) => v.isDeleted === "false").length;
  const totalVendors = usersDB.filter((u) => u.isVendor).length;
  const totalBookings = bookingsDB.length;

  const statsCards = [
    { icon: <MdOutlineSupervisorAccount />, amount: totalUsers, label: "Total Users", iconColor: "#03C9D7", iconBg: "#E5FAFB" },
    { icon: <MdDirectionsCar />, amount: totalVehicles, label: "Total Vehicles", iconColor: "rgb(254, 201, 15)", iconBg: "rgb(255, 244, 229)" },
    { icon: <BsBoxSeam />, amount: totalVendors, label: "Total Vendors", iconColor: "rgb(228, 106, 118)", iconBg: "rgb(255, 244, 229)" },
    { icon: <FiBarChart />, amount: totalBookings + 465, label: "Total Bookings", iconColor: "rgb(0, 194, 146)", iconBg: "rgb(235, 250, 242)" },
  ];

  return (
    <div className="mt-12">
      {/* stats row */}
      <div className="flex flex-wrap lg:flex-nowrap justify-center items-center lg:items-start">
        <div className="dark:text-gray-200 dark:bg-secondary-dark-bg h-44 rounded-xl w-full lg:w-80 xl:w-full 2xl:w-80 p-8 pt-9 m-3 bg-no-repeat bg-cover bg-slate-50 xl:h-[250px] 2xl:h-44">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-gray-400">Total Revenue</p>
              <p className="text-2xl text-black font-bold">₹5,58,000</p>
              <p className="text-xs text-green-500 mt-1">+23% from last month</p>
            </div>
          </div>
          <div className="mt-6">
            <Button color="white" bgColor="blue" text="View Report" borderRadius="10px" size="md" />
          </div>
        </div>

        <div className="flex m-3 flex-wrap justify-center xl:justify-start gap-1 items-center">
          {statsCards.map((item) => (
            <div key={item.label} className="bg-slate-50 dark:text-gray-200 dark:bg-secondary-dark-bg md:w-56 p-4 pt-9 rounded-2xl 2xl:h-44">
              <button type="button" style={{ color: item.iconColor, backgroundColor: item.iconBg }} className="text-2xl opacity-0.9 rounded-full p-2">
                {item.icon}
              </button>
              <p className="mt-3">
                <span className="text-lg font-semibold text-black">{item.amount}</span>
              </p>
              <p className="text-sm text-gray-400 mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* charts row 1 */}
      <div className="flex gap-4 m-4 flex-wrap justify-center">
        <div className="bg-white p-6 rounded-2xl flex-1 min-w-[320px]">
          <p className="text-xl font-semibold mb-1">Monthly Bookings & Revenue</p>
          <p className="text-xs text-gray-400 mb-4">Jan – Dec 2024</p>
          <div style={{ height: "300px", width: "100%" }}>
            <LineChart />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl w-full md:w-[340px]">
          <p className="text-xl font-semibold mb-1">Fleet Distribution</p>
          <p className="text-xs text-gray-400 mb-2">By vehicle type</p>
          <div style={{ height: "260px", width: "100%" }}>
            <Pie />
          </div>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {[
              { label: "Hatchback", color: "#6366f1" },
              { label: "Sedan", color: "#22c55e" },
              { label: "SUV", color: "#f59e0b" },
              { label: "Luxury", color: "#ec4899" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-1 text-xs text-gray-500">
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: item.color }} />
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* charts row 2 */}
      <div className="flex gap-4 m-4 flex-wrap justify-center">
        <div className="bg-white p-6 rounded-2xl flex-1 min-w-[320px]">
          <p className="text-xl font-semibold mb-1">Weekly Growth</p>
          <p className="text-xs text-gray-400 mb-4">Users · Vendors · Bookings</p>
          <div style={{ height: "280px", width: "100%" }}>
            <Stacked />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl w-full md:w-[340px]">
          <p className="text-xl font-semibold mb-4">Recent Bookings</p>
          {[
            { from: "Mumbai", to: "Pune", car: "Honda City", price: "₹5,000", status: "Confirmed" },
            { from: "Delhi", to: "Agra", car: "Swift LXI", price: "₹2,800", status: "Confirmed" },
            { from: "Bangalore", to: "Mysore", car: "Wagon R", price: "₹2,200", status: "Pending" },
            { from: "Pune", to: "Mumbai", car: "Alto 800", price: "₹1,600", status: "Confirmed" },
            { from: "Delhi", to: "Jaipur", car: "Maruti Ignis", price: "₹3,600", status: "Cancelled" },
          ].map((b, i) => (
            <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-700">{b.car}</p>
                <p className="text-xs text-gray-400">{b.from} → {b.to}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-800">{b.price}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${b.status === "Confirmed" ? "bg-green-100 text-green-700" : b.status === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-600"}`}>
                  {b.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* vehicles quick view */}
      <div className="m-4 bg-white p-6 rounded-2xl">
        <p className="text-xl font-semibold mb-4">Available Vehicles</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {vehiclesDB.filter((v) => v.isDeleted === "false").map((v) => (
            <div key={v._id} className="text-center">
              <img src={v.image[0]} alt={v.name} className="w-full h-20 object-contain rounded-lg bg-gray-50" />
              <p className="text-xs font-semibold mt-2 text-gray-700">{v.name}</p>
              <p className="text-xs text-green-600 font-bold">₹{v.price}/day</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminHomeMain;
