import Link from "next/link";

export default function NotFound() {
  return (
    <div className="home">
      <h1>That page is not on the desk.</h1>
      <p className="lede">The lessons live under Physics and Algebra.</p>
      <p>
        <Link href="/">Back to Bright Desk</Link>
      </p>
    </div>
  );
}
