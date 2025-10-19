// src/components/sections/Team.tsx
export default function Team() {
  return (
    <section id="team" className="py-20 px-6 text-center">
      <h2 className="text-3xl font-semibold mb-8">Meet the Team</h2>
      <div className="flex justify-center flex-wrap gap-6">
        {["Member 1", "Member 2", "Member 3", "Member 4"].map((member) => (
          <div
            key={member}
            className="bg-white p-6 rounded-xl shadow-md w-60 hover:shadow-lg transition"
          >
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4" />
            <h3 className="font-semibold">{member}</h3>
            <p className="text-sm text-gray-500">Researcher</p>
          </div>
        ))}
      </div>
    </section>
  );
}
