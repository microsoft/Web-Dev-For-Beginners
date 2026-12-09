import "./globals.css";

export const metadata = {
  title: "Memory Game",
  description: "A fun and challenging memory game built with Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
