import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rick and Morty App",
  description: "Aplicação baseada na API do Rick and Morty",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-green-600 text-white p-5 mb-5 mx-5 mt-2 rounded-md fixed z-100 left-0 right-0 shadow-xl">
          <nav className="flex md:justify-around items-center">
            <Link
              href="/"
              className="text-3xl font-bold hover:bg-green-700 rounded-md py-1 px-2 transition duration-300 ease-in-out hidden md:block"
            >
              <span className="hover:text-blue-300 transition duration-300 ease-in-out">Rick</span> and{" "}
              <span className="hover:text-yellow-200 transition duration-300 ease-in-out">Morty</span>
            </Link>
            <div className="flex gap-5 text-sm md:text-base mx-auto md:mx-0">
              <Link
                href="/characters"
                className="font-bold hover:-translate-y-1 hover:bg-green-700 rounded-md p-1 transition duration-300 ease-in-out"
              >
                Characters
              </Link>
              <Link
                href="/episodes"
                className="font-bold hover:-translate-y-1 hover:bg-green-700 rounded-md p-1 transition duration-300 ease-in-out"
              >
                Episodes
              </Link>
              <Link
                href="/locations"
                className="font-bold hover:-translate-y-1 hover:bg-green-700 rounded-md p-1 transition duration-300 ease-in-out"
              >
                Locations
              </Link>
            </div>
          </nav>
        </header>

        <main className="container mx-auto px-10 pt-27">{children}</main>
      </body>
    </html>
  );
}
