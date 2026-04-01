import { Header } from "@/components/header"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 px-6 max-w-4xl mx-auto pb-20">
        <h1 className="text-3xl font-bold mb-6">Terms and Conditions</h1>

        <p className="mb-4">
          By accessing and using this website you agree to comply with and be
          bound by these terms and conditions.
        </p>

        <p className="mb-4">
          All products and services offered on this website are subject to
          availability and we reserve the right to modify or discontinue
          products without notice.
        </p>

        <p>
          We reserve the right to update these terms at any time without
          prior notice.
        </p>
      </main>
    </div>
  )
}