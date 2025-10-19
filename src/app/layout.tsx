import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Thesis Landing Page",
  description: "Website to showcase our undergraduate thesis project."
};

export default function RootLayout({ children}: { children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">

        <Navbar />
        
        <main>{children}</main>
        
        <Footer />
      
      </body>
    </html>
  );
}