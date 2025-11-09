import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "./components/Footer";



export const metadata = {
  title: "Porterwings",
  description: "Porterwings",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>

      </head>
      <body >
        <Header />
        {children}


        <Footer />
      </body>
    </html>
  );
}
