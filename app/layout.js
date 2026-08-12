import { Heebo, Rubik } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["latin"],
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

export const metadata = {
  title: "Rivera Fitness | Personal Training",
  description:
    "Personalized one-on-one training, group classes, and nutrition coaching tailored to your fitness goals.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${heebo.variable} ${rubik.variable} antialiased`}
      >
        {children}
      </body>
      <Script src="https://kit.fontawesome.com/e8eb8b6e24.js" crossOrigin="anonymous" />
    </html>
  );
}
