import { Header } from "@/components/header"

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 px-6 max-w-4xl mx-auto pb-20">
        <h1 className="text-3xl font-bold mb-6">Shipping Policy</h1>

        <p className="mb-4">
          Orders are processed within one to three business days after
          payment confirmation.
        </p>

        <p className="mb-4">
          Delivery time depends on the shipping destination and courier service
          but typically ranges from three to seven business days.
        </p>

        <p>
          Customers will receive tracking information once the order
          has been shipped.
        </p>
      </main>
    </div>
  )
}