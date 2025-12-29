import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#f7f7f7]">
        {children}
      </body>
    </html>
  );
}
