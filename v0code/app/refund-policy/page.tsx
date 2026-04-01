import { Header } from "@/components/header"

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 px-6 max-w-4xl mx-auto pb-20">
        <h1 className="text-3xl font-bold mb-6">Refund Policy</h1>

        <p className="mb-4">
          Customers may request a refund or return within thirty days of receiving
          their order provided the product is unused and in its original condition.
        </p>

        <p className="mb-4">
          Once the returned item is received and inspected we will notify the customer
          regarding the approval or rejection of the refund.
        </p>

        <p>
          If approved the refund will be processed to the original payment method
          within a few business days.
        </p>
      </main>
    </div>
  )
}