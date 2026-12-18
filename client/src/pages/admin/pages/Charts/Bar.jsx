import { ResponsiveBar } from "@nivo/bar";
import { Header } from "../../components";

const data = [
  { month: "Jan", Hatchback: 8, Sedan: 3, SUV: 1 },
  { month: "Feb", Hatchback: 12, Sedan: 4, SUV: 2 },
  { month: "Mar", Hatchback: 16, Sedan: 6, SUV: 3 },
  { month: "Apr", Hatchback: 14, Sedan: 4, SUV: 2 },
  { month: "May", Hatchback: 20, Sedan: 7, SUV: 3 },
  { month: "Jun", Hatchback: 28, Sedan: 10, SUV: 4 },
  { month: "Jul", Hatchback: 25, Sedan: 9, SUV: 4 },
  { month: "Aug", Hatchback: 32, Sedan: 12, SUV: 6 },
  { month: "Sep", Hatchback: 30, Sedan: 11, SUV: 4 },
  { month: "Oct", Hatchback: 38, Sedan: 14, SUV: 8 },
  { month: "Nov", Hatchback: 35, Sedan: 13, SUV: 7 },
  { month: "Dec", Hatchback: 45, Sedan: 18, SUV: 7 },
];

const Bar = () => {
  return (
    <div className="p-6">
      <Header title="Bar Chart" category="Charts" />
      <div className="bg-white rounded-2xl p-6 mt-4" style={{ height: "400px" }}>
        <ResponsiveBar
          data={data}
          keys={["Hatchback", "Sedan", "SUV"]}
          indexBy="month"
          margin={{ top: 20, right: 110, bottom: 50, left: 60 }}
          padding={0.3}
          groupMode="grouped"
          colors={["#6366f1", "#22c55e", "#f59e0b"]}
          borderRadius={4}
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

export default Bar;
