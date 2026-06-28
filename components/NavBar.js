import Link from "next/link";
const sectors = [
  { name: "Home", path: "/" },
  { name: "Solar", path: "/solar" },
  { name: "Wind", path: "/wind" },
  { name: "Batteries", path: "/batteries" },
  { name: "Hydrogen", path: "/hydrogen" },
  { name: "Critical Minerals", path: "/critical-minerals" },
];
export default function NavBar() {
  return (
    <nav style={{
      display: "flex",
      gap: "1.5rem",
      padding: "1rem 2rem",
      backgroundColor: "#0f172a",
      borderBottom: "2px solid #22d3ee",
    }}>
      {sectors.map((s) => (
        <Link
          key={s.path}
          href={s.path}
          style={{ color: "#e2e8f0", textDecoration: "none", fontWeight: 500 }}
        >
          {s.name}
        </Link>
      ))}
    </nav>
  );
}
