import { ResponsiveBar } from "@nivo/bar";

const data = [
  { month: "Jan", Bookings: 12, Revenue: 14400 },
  { month: "Feb", Bookings: 18, Revenue: 21600 },
  { month: "Mar", Bookings: 25, Revenue: 30000 },
  { month: "Apr", Bookings: 20, Revenue: 24000 },
  { month: "May", Bookings: 30, Revenue: 36000 },
  { month: "Jun", Bookings: 42, Revenue: 50400 },
  { month: "Jul", Bookings: 38, Revenue: 45600 },
  { month: "Aug", Bookings: 50, Revenue: 60000 },
  { month: "Sep", Bookings: 45, Revenue: 54000 },
  { month: "Oct", Bookings: 60, Revenue: 72000 },
  { month: "Nov", Bookings: 55, Revenue: 66000 },
  { month: "Dec", Bookings: 70, Revenue: 84000 },
];

const LineChart = () => {
  return (
    <ResponsiveBar
      data={data}
      keys={["Bookings", "Revenue"]}
      indexBy="month"
      margin={{ top: 10, right: 90, bottom: 40, left: 60 }}
      padding={0.3}
      groupMode="grouped"
      colors={["#6366f1", "#22c55e"]}
      borderRadius={4}
      axisBottom={{ tickSize: 0, tickPadding: 8 }}
      axisLeft={{ tickSize: 0, tickPadding: 8 }}
      enableLabel={false}
      legends={[
        {
          dataFrom: "keys",
          anchor: "top-right",
          direction: "column",
          itemWidth: 80,
          itemHeight: 20,
          symbolSize: 10,
          symbolShape: "circle",
        },
      ]}
      theme={{
        axis: { ticks: { text: { fontSize: 11, fill: "#9ca3af" } } },
        grid: { line: { stroke: "#f3f4f6" } },
      }}
    />
  );
};

export default LineChart;
