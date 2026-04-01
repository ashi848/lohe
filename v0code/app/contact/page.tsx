import { Header } from "@/components/header"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 px-6 max-w-4xl mx-auto pb-20">
        <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

        <p className="mb-4">
          If you have any questions regarding orders shipping or returns
          please contact us using the information below.
        </p>

        <p className="mb-2">Email support@example.com</p>
        <p className="mb-2">Phone 0000000000</p>
      </main>
    </div>
  )
}