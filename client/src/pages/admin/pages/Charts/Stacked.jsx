import { ResponsiveBar } from "@nivo/bar";
import { Header } from "../../components";

const data = [
  { week: "Wk1", Users: 5, Vendors: 2, Bookings: 8 },
  { week: "Wk2", Users: 8, Vendors: 3, Bookings: 14 },
  { week: "Wk3", Users: 6, Vendors: 1, Bookings: 11 },
  { week: "Wk4", Users: 12, Vendors: 4, Bookings: 20 },
  { week: "Wk5", Users: 9, Vendors: 2, Bookings: 17 },
  { week: "Wk6", Users: 15, Vendors: 5, Bookings: 25 },
  { week: "Wk7", Users: 18, Vendors: 6, Bookings: 30 },
  { week: "Wk8", Users: 22, Vendors: 7, Bookings: 38 },
];

const Stacked = () => {
  return (
    <div className="p-6">
      <Header title="Stacked Chart" category="Charts" />
      <div className="flex gap-3 mt-4 flex-wrap">
        {[
          { label: "Total Users", value: 95, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Total Vendors", value: 30, color: "text-yellow-600", bg: "bg-yellow-50" },
          { label: "Total Bookings", value: 163, color: "text-green-600", bg: "bg-green-50" },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} rounded-xl p-4 flex-1 min-w-[140px]`}>
            <p className="text-xs text-gray-400">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 mt-4" style={{ height: "380px" }}>
        <ResponsiveBar
          data={data}
          keys={["Users", "Vendors", "Bookings"]}
          indexBy="week"
          margin={{ top: 20, right: 110, bottom: 50, left: 60 }}
          padding={0.35}
          groupMode="stacked"
          colors={["#6366f1", "#f59e0b", "#22c55e"]}
          borderRadius={3}
          axisBottom={{ tickSize: 0, tickPadding: 8 }}
          axisLeft={{ tickSize: 0, tickPadding: 8 }}
          enableLabel={false}
          legends={[
            {
              dataFrom: "keys", anchor: "bottom-right", direction: "column",
              itemWidth: 90, itemHeight: 20, symbolSize: 10, symbolShape: "circle",
            },
          ]}
          theme={{
            axis: { ticks: { text: { fontSize: 11, fill: "#9ca3af" } } },
            grid: { line: { stroke: "#f3f4f6" } },
          }}
        />
      </div>
    </div>
  );
};

export default Stacked;
