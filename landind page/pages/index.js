import Head from 'next/head'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div>
      <Head>
        <title>Acme — Beautiful landing page</title>
        <meta name="description" content="Acme — sample landing page built with Next.js & Tailwind" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-gray-50">
        <header className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <h1 className="text-xl font-bold">Acme</h1>
          <nav className="space-x-4 hidden md:block">
            <a href="#features" className="hover:underline">Features</a>
            <a href="#testimonials" className="hover:underline">Testimonials</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <div className="md:hidden">☰</div>
        </header>

        <Hero />
        <Features />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
