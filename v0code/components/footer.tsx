import Link from "next/link"

export default function Footer() {
  return (
    <footer style={{marginTop: "80px", padding: "20px", borderTop: "1px solid #ddd"}}>
      <div style={{display: "flex", gap: "20px", justifyContent: "center"}}>

        <Link href="/privacy-policy">Privacy Policy</Link>

        <Link href="/refund-policy">Refund Policy</Link>

        <Link href="/terms">Terms</Link>

        <Link href="/shipping-policy">Shipping Policy</Link>

        <Link href="/contact">Contact</Link>

      </div>
    </footer>
  )
}