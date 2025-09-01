"use client";

import Image from "next/image";
import HERO_IMG from "@/public/dybon-hero.webp";
import { AuroraBackground } from "@/components/ui/aurora-background";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Vortex } from "@/components/ui/vortex";
import { Button as MovingBorderButton } from "@/components/ui/moving-border";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { productsCatalogue } from "@/lib/constants";

export default function Home() {
  return (
    <>
      <AuroraBackground>
        <div className="relative z-10 mx-auto h-full w-full max-w-[1600px] px-5">
          <div className="h-full w-full flex-col items-center gap-5 lg:flex lg:flex-row">
            <div className="pt-24 lg:pt-0">
              <h1 className="text-balance text-4xl font-bold tracking-tight text-black/80 lg:text-6xl">
                DYBON
              </h1>
              <h2 className="mt-2 text-pretty text-lg font-medium text-gray-500 sm:text-xl/8">
                BOND THAT NEVER BREAKS
              </h2>
              <div className="mt-6 flex items-center gap-x-8">
                <Link href="/contact-us">
                  <MovingBorderButton
                    borderRadius="0.75rem"
                    className="border-none bg-[rgb(120,75,132)] bg-gradient-to-r from-[rgb(120,75,132)] to-[rgb(100,60,110)] p-2 text-[14px] font-bold text-white hover:bg-[rgb(120,75,132)]/90 hover:opacity-90"
                    containerClassName="h-12 w-44 lg:w-52"
                  >
                    Contact Us
                  </MovingBorderButton>
                </Link>
                <Link href="/products">
                  <Button variant="link" className="p-0 text-[16px] font-bold">
                    Our Products <ArrowRight className="ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mt-2 pb-2 lg:ml-auto lg:mt-0 lg:py-32">
              <Image
                src={HERO_IMG}
                width={400}
                height={400}
                className="w-full rounded-lg lg:ml-auto lg:w-10/12"
                alt=""
                priority
              />
            </div>
          </div>
        </div>
      </AuroraBackground>
      <div className="min-h-[30vh] overflow-hidden bg-[rgba(11, 1, 14, 1)]">
        <Vortex
          backgroundColor="rgba(6, 0, 8, 1)"
          rangeY={100}
          particleCount={15}
          baseHue={290}
          className="flex h-full w-full flex-col items-center justify-center px-5 py-8 text-white lg:py-16"
        >
          <div className="flex flex-col items-center">
            <h3 className="text-4xl font-bold">About Us</h3>
            <hr className="mb-8 mt-3 w-1/3 p-0" />
          </div>
          <h4 className="mx-auto max-w-3xl text-center">
            At DYBON, we are committed to redefining the standards of excellence
            in tile installation through innovative, high-performance adhesive
            solutions. As a trusted name in the tile and construction industry,
            we specialize in manufacturing premium-grade ceramic tile adhesives,
            grouts, additives and surface preparation products that meet global
            quality standards.
            <br />
            <br />
            Backed by cutting-edge technology, rigorous quality control, and a
            customer-first approach, our products are engineered for strength,
            durability and ease of application — making us the preferred choice
            of professionals across residential, commercial, and industrial
            projects.
          </h4>
        </Vortex>
      </div>
      <div className="mx-auto w-full max-w-[1600px] px-5 pb-10 pt-14">
        <div className="flex items-center mb-2">
          <h3 className="text-4xl font-bold text-black/80">Our Products</h3>
          <Link href="/products" className="ml-auto">
            <Button variant="link" className="p-1 px-6 py-3 pr-0 font-bold">
              View All <ArrowRight className="ml-1" />
            </Button>
          </Link>
        </div>
        <h4 className="mt-1 text-pretty text-lg font-medium text-gray-500">
          Explore our extensive range of high-quality Tile Adhesion products,
          including adhesives, expoxy grouts, tile groutes etc. Sourced globally
          and crafted for excellence, we bring reliable brands to meet your
          everyday needs.
        </h4>
        <div className="mt-4 grid w-full grid-cols-1 gap-4 lg:grid-cols-5 rounded-lg p-2 bg-white/10">
          {productsCatalogue.map(({ id, imageSrc, label }) => (
            <Link
              key={id}
              href={`/products?type=${id}`}
              className="group relative flex items-end justify-start overflow-hidden rounded-lg border-2 border-gray-400 bg-white/30"
            >
              <Image
                src={imageSrc}
                alt={label}
                width={240}
                height={170}
                className="mx-auto duration-300 group-hover:scale-105"
              />
              <div className="absolute w-full rounded-b-lg bg-white/30 px-4 py-1 text-center text-xl font-semibold text-black/80 backdrop-blur-sm duration-300">
                {label}
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="relative mx-auto my-20 w-full max-w-[1600px] px-5">
        <div className="flex !h-auto w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-slate-100 px-5 pb-32 pt-32 shadow-sm bg-dot-black/[0.2]">
          <div className="pointer-events-none absolute inset-0 mx-5 flex items-center justify-center rounded-lg bg-slate-100 [mask-image:radial-gradient(ellipse_at_center,transparent_10%,black)]"></div>
          <h3 className="z-20 text-balance text-center text-4xl font-bold text-black/80">
            Ready to Grow with Us?
          </h3>
          <h4 className="z-20 mt-2 text-pretty text-center font-medium text-gray-500">
            Buy our products
          </h4>
          <div className="z-20 mt-10 grid grid-cols-1 items-center gap-6 text-center lg:grid-cols-2">
            <Link href="/contact-us">
              <MovingBorderButton
                borderRadius="0.75rem"
                className="border-none bg-[rgb(120,75,132)] bg-gradient-to-r from-[rgb(120,75,132)] to-[rgb(100,60,110)] p-2 text-[14px] font-bold text-white hover:bg-[rgb(120,75,132)]/90 hover:opacity-90"
                containerClassName="h-12 w-52"
              >
                Contact Us
              </MovingBorderButton>
            </Link>
            <Link href="/products">
              <Button variant="link" className="p-0 text-[16px] font-bold">
                Our Products <ArrowRight className="ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
