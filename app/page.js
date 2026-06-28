export default function Home() {
  return (
    <div style={{ maxWidth: 720, margin: "4rem auto", textAlign: "center" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
        Energy-Transition Supply-Chain Atlas
      </h1>
      <p style={{ fontSize: "1.2rem", color: "#94a3b8" }}>
        Interactive maps, Sankey diagrams, and data tables tracking who mines,
        refines, manufactures, and deploys the hardware behind the global energy
        transition.
      </p>
      <p style={{ marginTop: "2rem", color: "#64748b", fontSize: "0.9rem" }}>
        Select a sector above to explore.
      </p>
    </div>
  );
}
