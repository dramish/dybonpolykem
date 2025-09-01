import Link from "next/link";
import Image from "next/image";
import LOGO from "@/assets/dybon-logo.webp";

export default function Footer() {
  return (
    <footer className="bg-[rgb(120,75,132)]">
      <div className="mx-auto max-w-[1600px] px-5 pb-6 pt-12">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center">
              <div className="bg-white rounded-lg p-2">
                <Image src={LOGO} width={160} alt="DYBON POLYKEM" />
              </div>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-6">
            <div>
              <p className="mb-3 font-semibold text-white">Sitemap</p>
              <ul className="text-sm text-white">
                <li className="mb-3">
                  <Link href="/products" className="hover:underline">
                    Products
                  </Link>
                </li>
                <li className="mb-3">
                  <Link href="/contact-us" className="hover:underline">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-3 font-semibold text-white">Legal</p>
              <ul className="text-sm text-white">
                <li className="mb-3">
                  <Link href="/privacy-policy" className="hover:underline">
                    Privacy Policy
                  </Link>
                </li>
                <li className="mb-3">
                  <Link href="/terms-n-conditions" className="hover:underline">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-4 border-gray-200" />
        <div className="pt-2 sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-white">
            © {new Date().getFullYear()}{" "}
            <Link href="/" className="hover:underline">
              DYBON POLYKEM
            </Link>
            . All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
