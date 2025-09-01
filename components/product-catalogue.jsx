"use client";

import { useRef, useEffect, useState } from "react";
import {
  productsCatalogue,
  productsCatalogueImageCounts,
  productsCatalogueImageTexts, // <-- import the correct variable
  productTextDev,
} from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ProductCatalogue() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") ?? productsCatalogue[0].id;
  const itemRefs = useRef({});
  const [priorityLimit, setPriorityLimit] = useState(10);

  useEffect(() => {
    if (itemRefs.current[type]) {
      itemRefs.current[type].scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "nearest",
      });
    }
  }, [type]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1024) {
        setPriorityLimit(8);
      } else {
        setPriorityLimit(10);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="scrollbar-hide flex gap-6 mb-12 overflow-x-auto overflow-y-hidden whitespace-nowrap">
        {productsCatalogue.map(({ label, id }) => (
          <div
            key={id}
            className="min-h-10 min-w-64 flex-1 text-center"
            ref={(ele) => (itemRefs.current[id] = ele)}
          >
            <Link
              href={{ query: { type: id } }}
              className={`text-pretty px-3 pb-2 duration-300 ${id === type ? "border-b-4 border-[rgb(120,75,132)]" : ""}`}
            >
              <h2
                className={`inline bg-gradient-to-t ${id === type ? "from-[rgb(120,75,132)]" : "from-black/60"} to-black bg-clip-text text-center text-2xl font-bold tracking-tight text-transparent duration-300`}
              >
                {label}
              </h2>
            </Link>
          </div>
        ))}
      </div>
      {/* Show image and text for all images */}
      <div className="grid min-h-[65vh] grid-cols-1 gap-6 -mt-4 pt-2">
        {Array.from({ length: productsCatalogueImageCounts[type] }).map(
          (_, index) => {
            const imageText = productsCatalogueImageTexts[type]?.[index];
            return (
              <div
                className="flex flex-col lg:flex-row items-center lg:items-start gap-6 rounded-lg p-4 lg:p-6"
                key={`${type}-${index}`}
              >
                <div className="flex-shrink-0 w-full lg:w-1/3 flex justify-center">
                  <Image
                    src={`/products/${type}/${index + 1}.webp`}
                    alt={`${type} type product image - ${index + 1}`}
                    width={250}
                    height={180}
                    className="rounded-lg object-contain"
                    priority={index < priorityLimit}
                  />
                </div>
                <div className="w-full lg:w-2/3">
                  {imageText?.heading && (
                    <h2 className="text-2xl font-bold mb-4">
                      {imageText.heading}
                    </h2>
                  )}
                  {imageText?.sections ? (
                    imageText.sections.map((section, sIdx) => (
                      <div key={sIdx} className="mb-4">
                        <h3 className="text-lg font-semibold mb-2">
                          {section.heading}
                        </h3>
                        {section.tableData ? (
                          <table className="mb-2 w-full border border-gray-200 rounded">
                            <tbody>
                              {section.tableData.map((row, idx) => (
                                <tr
                                  key={idx}
                                  className="border-b last:border-b-0"
                                >
                                  <td className="py-1 px-2 font-medium text-gray-700 w-1/2">
                                    {row.key}
                                  </td>
                                  <td className="py-1 px-2 text-gray-600 w-1/2">
                                    {row.value}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        ) : (
                          <ul className="list-disc list-inside space-y-1">
                            {section.bulletPoints.map((point, idx) => (
                              <li key={idx}>{point}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))
                  ) : (
                    <>
                      <h2 className="text-xl font-semibold mb-2">
                        {imageText?.heading ?? productTextDev.heading}
                      </h2>
                      <ul className="list-disc list-inside space-y-1">
                        {(
                          imageText?.bulletPoints ?? productTextDev.bulletPoints
                        ).map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            );
          },
        )}
      </div>
    </>
  );
}
