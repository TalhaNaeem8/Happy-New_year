import "./globals.css";

export const metadata = {
  title: "Happy New Year 2027",
  description: "Simple Happy New Year wish aur family ke liye duayein.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ur">
      <body>{children}</body>
    </html>
  );
}
