import { ResponsiveBar } from "@nivo/bar";
import { Header } from "../../components";

const data = [
  { month: "Jan", Completed: 8, OnTrip: 2, Cancelled: 2 },
  { month: "Feb", Completed: 14, OnTrip: 3, Cancelled: 1 },
  { month: "Mar", Completed: 20, OnTrip: 4, Cancelled: 1 },
  { month: "Apr", Completed: 16, OnTrip: 3, Cancelled: 1 },
  { month: "May", Completed: 25, OnTrip: 4, Cancelled: 1 },
  { month: "Jun", Completed: 35, OnTrip: 5, Cancelled: 2 },
  { month: "Jul", Completed: 30, OnTrip: 6, Cancelled: 2 },
  { month: "Aug", Completed: 40, OnTrip: 7, Cancelled: 3 },
  { month: "Sep", Completed: 36, OnTrip: 6, Cancelled: 3 },
  { month: "Oct", Completed: 48, OnTrip: 8, Cancelled: 4 },
  { month: "Nov", Completed: 44, OnTrip: 7, Cancelled: 4 },
  { month: "Dec", Completed: 56, OnTrip: 10, Cancelled: 4 },
];

const ColorMapping = () => {
  return (
    <div className="p-6">
      <Header title="Color Mapping" category="Charts" />
      <div className="flex gap-3 mt-4 flex-wrap">
        {[
          { label: "Completed", color: "bg-green-500", count: 372 },
          { label: "On Trip", color: "bg-indigo-500", count: 65 },
          { label: "Cancelled", color: "bg-red-400", count: 28 },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-4 flex items-center gap-3 flex-1 min-w-[140px] shadow-sm">
            <span className={`w-3 h-3 rounded-full ${s.color}`} />
            <div>
              <p className="text-xs text-gray-400">{s.label}</p>
              <p className="font-bold text-gray-800">{s.count}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 mt-4" style={{ height: "380px" }}>
        <ResponsiveBar
          data={data}
          keys={["Completed", "OnTrip", "Cancelled"]}
          indexBy="month"
          margin={{ top: 20, right: 110, bottom: 50, left: 60 }}
          padding={0.3}
          groupMode="stacked"
          colors={["#22c55e", "#6366f1", "#ef4444"]}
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

export default ColorMapping;
