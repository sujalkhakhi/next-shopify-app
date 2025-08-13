import Link from 'next/link'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">
          Welcome to Shopify Next.js App
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A modern e-commerce application built with Next.js 14 and Tailwind CSS
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h2 className="text-xl font-semibold mb-3">Products</h2>
            <p className="text-gray-600 mb-4">Browse our product catalog</p>
            <Link 
              href="/products" 
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              View Products
            </Link>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h2 className="text-xl font-semibold mb-3">About</h2>
            <p className="text-gray-600 mb-4">Learn more about our company</p>
            <Link 
              href="/about" 
              className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
            >
              Learn More
            </Link>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h2 className="text-xl font-semibold mb-3">Contact</h2>
            <p className="text-gray-600 mb-4">Get in touch with us</p>
            <Link 
              href="/contact" 
              className="inline-block bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}