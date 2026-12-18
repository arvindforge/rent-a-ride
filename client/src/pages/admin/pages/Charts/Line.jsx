import { ResponsiveLine } from "@nivo/line";
import { Header } from "../../components";

const data = [
  {
    id: "Revenue",
    color: "#6366f1",
    data: [
      { x: "Jan", y: 14400 }, { x: "Feb", y: 21600 }, { x: "Mar", y: 30000 },
      { x: "Apr", y: 24000 }, { x: "May", y: 36000 }, { x: "Jun", y: 50400 },
      { x: "Jul", y: 45600 }, { x: "Aug", y: 60000 }, { x: "Sep", y: 54000 },
      { x: "Oct", y: 72000 }, { x: "Nov", y: 66000 }, { x: "Dec", y: 84000 },
    ],
  },
  {
    id: "Bookings",
    color: "#22c55e",
    data: [
      { x: "Jan", y: 12 }, { x: "Feb", y: 18 }, { x: "Mar", y: 25 },
      { x: "Apr", y: 20 }, { x: "May", y: 30 }, { x: "Jun", y: 42 },
      { x: "Jul", y: 38 }, { x: "Aug", y: 50 }, { x: "Sep", y: 45 },
      { x: "Oct", y: 60 }, { x: "Nov", y: 55 }, { x: "Dec", y: 70 },
    ],
  },
];

const Line = () => {
  return (
    <div className="p-6">
      <Header title="Line Chart" category="Charts" />
      <div className="bg-white rounded-2xl p-6 mt-4" style={{ height: "400px" }}>
        <ResponsiveLine
          data={data}
          margin={{ top: 20, right: 110, bottom: 50, left: 60 }}
          xScale={{ type: "point" }}
          yScale={{ type: "linear", min: "auto", max: "auto" }}
          curve="catmullRom"
          axisBottom={{ tickSize: 0, tickPadding: 10 }}
          axisLeft={{ tickSize: 0, tickPadding: 10 }}
          colors={{ datum: "color" }}
          pointSize={8}
          pointColor={{ theme: "background" }}
          pointBorderWidth={2}
          pointBorderColor={{ from: "serieColor" }}
          enableArea={false}
          useMesh={true}
          legends={[
            {
              anchor: "bottom-right", direction: "column",
              itemWidth: 80, itemHeight: 20, symbolSize: 10, symbolShape: "circle",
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

export default Line;
