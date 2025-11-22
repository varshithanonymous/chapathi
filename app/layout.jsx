import "./globals.css";

export const metadata = { 
  title: "chapathi",
  description: "fell home"
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}