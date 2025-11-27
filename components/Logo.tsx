import Link from 'next/link';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center group">
      <span className="text-4xl font-bold" style={{ color: '#EE6123' }}>bitly</span>
    </Link>
  );
}
