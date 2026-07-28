import "../ui/global.css";
import { manrope } from "../ui/fonts";
import Header from "../ui/components/Header"
import Footer from "../ui/components/Footer"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${manrope.className} antialiased bg-white`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

