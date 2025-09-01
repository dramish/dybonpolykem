import PageHeader from "@/components/page-header";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Contact Us",
};

export default function ContactUs() {
  return (
    <>
      <PageHeader text="Contact Us" />
      <div className="mx-auto grid min-h-[60dvh] w-full max-w-[1600px] gap-6 px-5 pb-32 pt-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="flex items-center gap-2 bg-gradient-to-t from-[#016da2] to-black bg-clip-text text-center tracking-tight text-transparent">
              <MapPin className="size-[32px] text-[#016da2]" />
              <span className="text-2xl font-bold">Address</span>
            </h2>
            <p className="ml-10 mt-1 text-lg text-black/80">
              DYBON Polykem
              <br />
              A-239, Chhatarpur Extn., <br />
              New Delhi - 110 074
              <br />
            </p>
          </div>
          <div>
            <h2 className="flex items-center gap-2 bg-gradient-to-t from-[#016da2] to-black bg-clip-text text-center tracking-tight text-transparent">
              <Phone className="size-[32px] text-[#016da2]" />
              <span className="text-2xl font-bold">Phone</span>
            </h2>
            <p className="ml-10 mt-1 text-lg text-black/80">
              Office No. +91 9871496793
            </p>
          </div>
          <div>
            <h2 className="flex items-center gap-2 bg-gradient-to-t from-[#016da2] to-black bg-clip-text text-center tracking-tight text-transparent">
              <Mail className="size-[32px] text-[#016da2]" />
              <span className="text-2xl font-bold">Email</span>
            </h2>
            <p className="ml-10 mt-1 text-lg text-black/80">
              Send us an email at{" "}
              <Link className="underline" href="mailto:dybon25@gmail.com">
                dybon25@gmail.com
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
