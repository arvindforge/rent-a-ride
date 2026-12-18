import { ResponsiveLine } from "@nivo/line";
import { Header } from "../../components";

const data = [
  {
    id: "New Users",
    color: "#6366f1",
    data: [
      { x: "Wk1", y: 5 }, { x: "Wk2", y: 8 }, { x: "Wk3", y: 6 },
      { x: "Wk4", y: 12 }, { x: "Wk5", y: 9 }, { x: "Wk6", y: 15 },
      { x: "Wk7", y: 18 }, { x: "Wk8", y: 22 }, { x: "Wk9", y: 20 },
      { x: "Wk10", y: 28 }, { x: "Wk11", y: 25 }, { x: "Wk12", y: 35 },
    ],
  },
  {
    id: "New Vendors",
    color: "#f59e0b",
    data: [
      { x: "Wk1", y: 2 }, { x: "Wk2", y: 3 }, { x: "Wk3", y: 1 },
      { x: "Wk4", y: 4 }, { x: "Wk5", y: 2 }, { x: "Wk6", y: 5 },
      { x: "Wk7", y: 6 }, { x: "Wk8", y: 4 }, { x: "Wk9", y: 7 },
      { x: "Wk10", y: 5 }, { x: "Wk11", y: 8 }, { x: "Wk12", y: 10 },
    ],
  },
];

const Area = () => {
  return (
    <div className="p-6">
      <Header title="Area Chart" category="Charts" />
      <div className="bg-white rounded-2xl p-6 mt-4" style={{ height: "400px" }}>
        <ResponsiveLine
          data={data}
          margin={{ top: 20, right: 110, bottom: 50, left: 60 }}
          xScale={{ type: "point" }}
          yScale={{ type: "linear", min: 0, max: "auto" }}
          curve="catmullRom"
          axisBottom={{ tickSize: 0, tickPadding: 10 }}
          axisLeft={{ tickSize: 0, tickPadding: 10 }}
          colors={{ datum: "color" }}
          enableArea={true}
          areaOpacity={0.15}
          pointSize={6}
          pointColor={{ theme: "background" }}
          pointBorderWidth={2}
          pointBorderColor={{ from: "serieColor" }}
          useMesh={true}
          legends={[
            {
              anchor: "bottom-right", direction: "column",
              itemWidth: 100, itemHeight: 20, symbolSize: 10, symbolShape: "circle",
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

export default Area;
