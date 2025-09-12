import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Halaman Utama (Home)</h1>
      <ul>
        <li>
          <Link href="/about">Ke Halaman About</Link>
        </li>
        <li>
          <Link href="/profile">Ke Halaman Profile</Link>
        </li>
      </ul>
    </main>
  );
}

