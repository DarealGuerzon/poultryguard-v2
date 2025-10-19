// src/components/sections/Objective.tsx
import Card from "@/components/ui/Card";

export default function Objective() {
  return (
    <section id="objective" className="py-20 px-6 text-center">
      <h2 className="text-3xl font-semibold mb-8">Objective</h2>
      <div className="flex justify-center">
        <Card
          title="Main Goal"
          content="To monitor and prevent heat stress in chickens using real-time temperature sensors and an intelligent alert system."
        />
      </div>
    </section>
  );
}
