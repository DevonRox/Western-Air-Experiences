import "../ui/global.css";
import { manrope } from "../ui/fonts";
import Header from "../ui/components/Header"
import Footer from "../ui/components/Footer"
import { TripProvider } from "../ui/context/TripContext";
import TripPlannerOverlay from "../ui/components/TripPlannerOverlay";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${manrope.className} antialiased bg-white`}>
        <TripProvider>
          <Header />
          {children}
          <Footer />
          <TripPlannerOverlay />
        </TripProvider>
      </body>
    </html>
  );
}

