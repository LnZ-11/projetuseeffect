'use client'

import SearchBar from "./Components/searchbar";
import "./globals.css";
import useRequiredApiKey from "./Hooks/useRequiredApiKey";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Ensure that the API key is required before rendering the layout
  useRequiredApiKey();
  return (
    <html lang="en">
      <body className="flex justify-evenly">
        <div className="flex flex-col w-[80vw] items-center">
          <SearchBar />
          {children}
        </div>
      </body>
    </html>
  );
}
