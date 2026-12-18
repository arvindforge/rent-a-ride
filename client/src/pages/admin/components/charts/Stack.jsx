import { ResponsiveBar } from "@nivo/bar";

const data = [
  { week: "Wk1", Users: 5, Vendors: 2, Bookings: 8 },
  { week: "Wk2", Users: 8, Vendors: 3, Bookings: 14 },
  { week: "Wk3", Users: 6, Vendors: 1, Bookings: 11 },
  { week: "Wk4", Users: 12, Vendors: 4, Bookings: 20 },
  { week: "Wk5", Users: 9, Vendors: 2, Bookings: 17 },
  { week: "Wk6", Users: 15, Vendors: 5, Bookings: 25 },
];

const Stack = () => {
  return (
    <ResponsiveBar
      data={data}
      keys={["Users", "Vendors", "Bookings"]}
      indexBy="week"
      margin={{ top: 10, right: 90, bottom: 40, left: 50 }}
      padding={0.35}
      groupMode="stacked"
      colors={["#6366f1", "#f59e0b", "#22c55e"]}
      borderRadius={3}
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

export default Stack;
