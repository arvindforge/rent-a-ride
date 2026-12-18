import { ResponsivePie } from "@nivo/pie";
import { Header } from "../../components";

const data = [
  { id: "Hatchback", label: "Hatchback", value: 45, color: "#6366f1" },
  { id: "Sedan", label: "Sedan", value: 20, color: "#22c55e" },
  { id: "SUV", label: "SUV", value: 20, color: "#f59e0b" },
  { id: "Luxury", label: "Luxury", value: 15, color: "#ec4899" },
];

const Pie = () => {
  return (
    <div className="p-6">
      <Header title="Pie Chart" category="Charts" />
      <div className="bg-white rounded-2xl p-6 mt-4" style={{ height: "420px" }}>
        <ResponsivePie
          data={data}
          margin={{ top: 30, right: 80, bottom: 30, left: 80 }}
          innerRadius={0.5}
          padAngle={2}
          cornerRadius={4}
          colors={{ datum: "data.color" }}
          borderWidth={0}
          arcLinkLabelsSkipAngle={10}
          arcLinkLabelsTextColor="#6b7280"
          arcLinkLabelsThickness={2}
          arcLinkLabelsColor={{ from: "color" }}
          arcLabelsSkipAngle={10}
          arcLabelsTextColor="#fff"
          legends={[
            {
              anchor: "bottom", direction: "row", itemWidth: 90,
              itemHeight: 20, symbolSize: 10, symbolShape: "circle",
            },
          ]}
        />
      </div>
    </div>
  );
};

export default Pie;
