import "./globals.css";
import NavBar from "@/components/NavBar";
export const metadata = {
  title: "Energy-Transition Supply-Chain Atlas",
  description: "Interactive maps and charts tracking global clean-energy supply chains",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main style={{ padding: "2rem" }}>{children}</main>
      </body>
    </html>
  );
}
