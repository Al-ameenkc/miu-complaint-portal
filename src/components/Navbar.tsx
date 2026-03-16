import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-blue-600">
              MIU <span className="text-slate-700 underline decoration-blue-500">Support</span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-slate-600 hover:text-blue-600 transition">Home</Link>
            <Link href="/dashboard" className="text-slate-600 hover:text-blue-600 transition">My Complaints</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-600"
            >
              Log in
            </Link>
            <Link 
              href="/register" 
              className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}