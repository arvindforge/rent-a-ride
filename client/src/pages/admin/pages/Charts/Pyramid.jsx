import { ResponsiveBar } from "@nivo/bar";
import { Header } from "../../components";

const data = [
  { age: "18-24", Male: 45, Female: 38 },
  { age: "25-34", Male: 80, Female: 72 },
  { age: "35-44", Male: 60, Female: 55 },
  { age: "45-54", Male: 35, Female: 30 },
  { age: "55-64", Male: 18, Female: 15 },
  { age: "65+",   Male: 8,  Female: 6  },
];

const Pyramid = () => {
  return (
    <div className="p-6">
      <Header title="Pyramid Chart" category="Charts" />
      <p className="text-sm text-gray-400 mt-1 mb-4">User age group distribution by gender</p>
      <div className="bg-white rounded-2xl p-6" style={{ height: "420px" }}>
        <ResponsiveBar
          data={data}
          keys={["Male", "Female"]}
          indexBy="age"
          layout="horizontal"
          margin={{ top: 20, right: 110, bottom: 50, left: 60 }}
          padding={0.3}
          groupMode="grouped"
          colors={["#6366f1", "#ec4899"]}
          borderRadius={4}
          axisBottom={{ tickSize: 0, tickPadding: 8 }}
          axisLeft={{ tickSize: 0, tickPadding: 8 }}
          enableLabel={false}
          legends={[
            {
              dataFrom: "keys", anchor: "bottom-right", direction: "column",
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

export default Pyramid;
