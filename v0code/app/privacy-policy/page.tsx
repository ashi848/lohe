import { Header } from "@/components/header"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 px-6 max-w-4xl mx-auto pb-20">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

        <p className="mb-4">
          We respect your privacy and are committed to protecting your personal information.
          When you place an order on our website we may collect information such as your
          name email address shipping address and payment details.
        </p>

        <p className="mb-4">
          This information is used only to process orders improve our services and
          communicate with customers. We do not sell or share your personal information
          with third parties except when required to process payments or deliver orders.
        </p>

        <p>
          By using this website you agree to the collection and use of information
          in accordance with this policy.
        </p>
      </main>
    </div>
  )
}