import { ResponsiveBar } from "@nivo/bar";
import { Header } from "../../components";

const data = [
  { quarter: "Q1", Revenue: 66000, Expenses: 42000, Profit: 24000 },
  { quarter: "Q2", Revenue: 110400, Expenses: 68000, Profit: 42400 },
  { quarter: "Q3", Revenue: 159600, Expenses: 95000, Profit: 64600 },
  { quarter: "Q4", Revenue: 222000, Expenses: 130000, Profit: 92000 },
];

const Financial = () => {
  return (
    <div className="p-6">
      <Header title="Financial Chart" category="Charts" />
      <div className="flex gap-4 mt-4 flex-wrap">
        {[
          { label: "Total Revenue", value: "₹5,58,000", color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Total Expenses", value: "₹3,35,000", color: "text-red-500", bg: "bg-red-50" },
          { label: "Net Profit", value: "₹2,23,000", color: "text-green-600", bg: "bg-green-50" },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} rounded-2xl p-5 flex-1 min-w-[160px]`}>
            <p className="text-xs text-gray-400">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 mt-4" style={{ height: "380px" }}>
        <ResponsiveBar
          data={data}
          keys={["Revenue", "Expenses", "Profit"]}
          indexBy="quarter"
          margin={{ top: 20, right: 110, bottom: 50, left: 70 }}
          padding={0.3}
          groupMode="grouped"
          colors={["#6366f1", "#ef4444", "#22c55e"]}
          borderRadius={4}
          axisBottom={{ tickSize: 0, tickPadding: 8 }}
          axisLeft={{ tickSize: 0, tickPadding: 8, format: (v) => `₹${v / 1000}k` }}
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

export default Financial;
