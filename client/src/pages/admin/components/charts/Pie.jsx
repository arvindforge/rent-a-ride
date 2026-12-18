import { ResponsivePie } from "@nivo/pie";

const data = [
  { id: "Hatchback", label: "Hatchback", value: 45, color: "#6366f1" },
  { id: "Sedan", label: "Sedan", value: 20, color: "#22c55e" },
  { id: "SUV", label: "SUV", value: 20, color: "#f59e0b" },
  { id: "Luxury", label: "Luxury", value: 15, color: "#ec4899" },
];

const Pie = () => {
  return (
    <ResponsivePie
      data={data}
      margin={{ top: 20, right: 60, bottom: 20, left: 60 }}
      innerRadius={0.55}
      padAngle={2}
      cornerRadius={4}
      colors={{ datum: "data.color" }}
      borderWidth={0}
      enableArcLinkLabels={true}
      arcLinkLabelsSkipAngle={10}
      arcLinkLabelsTextColor="#6b7280"
      arcLinkLabelsThickness={2}
      arcLinkLabelsColor={{ from: "color" }}
      arcLabelsSkipAngle={10}
      arcLabelsTextColor="#fff"
      legends={[]}
    />
  );
};

export default Pie;
