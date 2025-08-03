import UnitCard from "@/components/unit-card";

export default function Home() {
  return (
    <div className="container mx-auto p-4">
      <div>
        <UnitCard
          name="Greenhouse 1"
          unitId="GH-001"
          humidity={65}
          lightIntensity={1200}
          soilMoisture={40}
          temperature={25}
        />
      </div>
    </div>
  );
}
