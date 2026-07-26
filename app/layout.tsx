import "../ui/global.css";
import { manrope } from "../ui/fonts";
import Header from "../ui/components/Header"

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
      </body>
    </html>
  );
}

