import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { useRouter } from 'next/router';
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const router = useRouter();

  return (
    <div>
      Hello World!
      <br /><br />

      <div>
        <button onClick={() => router.push('/about?name=omkar')}>About us</button>
        <br />
        <button onClick={() => router.push('/contact')}>Contact us</button>
        <br />
        <Link href="/about">
          Go To About
        </Link>
        <br />
        <Link href="/product/123">
          Go To Product
        </Link>
        <br />
        <Link href="/services">
          Go To Services
        </Link>
        <br />
        <button onClick={() => router.push('/services?name=businesses')}>Our Services</button>
        <br />
        <Link href="/floors/5">
          Go 5 Floors
        </Link>
      </div>
    </div>
  );
}
