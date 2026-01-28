import { Instagram, Mail } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white border-t">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <a href="mailto:info@blurmediagroup.com" className="hover:text-gray-600">
              info@blurmediagroup.com
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <Instagram className="h-5 w-5" />
              <a
                href="https://www.instagram.com/blurmediagroup"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-600"
              >
                @blurmediagroup
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/terms" className="hover:text-gray-600">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-gray-600">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Info */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Blur Media Group</h3>
            <p className="text-gray-600">Creating engaging content that connects brands with their audience.</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t pt-8">
          <p className="text-center text-gray-500 text-sm">© {currentYear} Blur Media Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

