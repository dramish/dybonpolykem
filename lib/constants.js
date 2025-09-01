import PRODUCTS_IMG_1 from "@/assets/our-products/img1.webp";
import PRODUCTS_IMG_2 from "@/assets/our-products/img2.webp";
import PRODUCTS_IMG_3 from "@/assets/our-products/img3.webp";
import PRODUCTS_IMG_4 from "@/assets/our-products/img4.webp";
import PRODUCTS_IMG_5 from "@/assets/our-products/img5.webp";

const productTypes = [
  "Tile Adhesive",
  "Tiles Grout",
  "Epoxy Grout",
  "Grout Admix",
  "Tile Cleaner",
];

const productImages = [
  PRODUCTS_IMG_1,
  PRODUCTS_IMG_2,
  PRODUCTS_IMG_3,
  PRODUCTS_IMG_4,
  PRODUCTS_IMG_5,
];
const productImageCounts = [4, 1, 1, 1, 1];

const generateSlug = (label) =>
  label.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-");

export const productsCatalogue = productTypes.map((type, index) => ({
  id: generateSlug(type),
  imageSrc: productImages[index],
  label: type,
}));

export const productsCatalogueImageCounts = productTypes.reduce(
  (acc, type, index) => {
    acc[generateSlug(type)] = productImageCounts[index];
    return acc;
  },
  {},
);

export const productTextDev = {
  heading: "Key Features",
  bulletPoints: [
    "High bonding strength for tiles and stones",
    "Water-resistant and durable formulation",
    "Easy to apply and clean",
    "Suitable for interior and exterior use",
    "Compatible with various tile types",
  ],
};

// Example structure for unique text per image per product type
export const productsCatalogueImageTexts = {
  "tile-adhesive": [
    {
      heading: "DYBON Tile Adhesive Type 1\nStandard Ceramic Tile Adhesive",
      sections: [
        {
          heading: "Key Features",
          bulletPoints: [
            "High-performance, ready-to-use, cement-based adhesive for ceramic tiles",
            "Polymer-modified for enhanced bond strength, flexibility, and water resistance",
            "Suitable for internal floor and wall tiling",
            "Ideal for fixing ceramic tiles on concrete, cement screeds, and plastered surfaces",
            "Not recommended for glass mosaic, vitrified tiles, or external applications",
            "Colour: Grey",
            "Coverage: 3.5 to 4 kg/m², depending on substrate smoothness and trowel size",
            "Shelf Life: 12 months from date of manufacture when stored unopened in a dry place, away from sunlight and moisture",
          ],
        },
        {
          heading: "Compliance Standard",
          bulletPoints: ["Compliant with IS 15477:2019, Type 1"],
        },
        {
          heading: "Technical Characteristics",
          tableData: [
            { key: "Base", value: "Cement-based with polymer modification" },
            { key: "Pot Life", value: "Approx. 3 – 4 hours" },
            { key: "Open Time", value: "Min. 20 minutes" },
            { key: "Adjustability Time", value: "Approx. 10 – 15 minutes" },
            { key: "Curing Time", value: "24 hrs" },
            {
              key: "Bed Thickness",
              value:
                "3-8 mm (Wall: Use thin bed trowel, Floor: Use thick bed trowel)",
            },
            { key: "Temp Resistance", value: "-30 °C to +150 °C" },
            {
              key: "Tensile Adhesion Strength",
              value: "≥ 0.5 N/mm² (Initial)",
            },
          ],
        },
        {
          heading: "Packaging",
          bulletPoints: [
            "20 kg moisture-resistant laminated HDPE bags with inner liner",
          ],
        },
      ],
    },
    {
      heading: "DYBON Tile Adhesive Type 2 – Vitrified & Ceramic Tile Adhesive",
      sections: [
        {
          heading: "Key Features",
          bulletPoints: [
            "Polymer-enriched, cement-based adhesive for wall and floor applications",
            "High bond strength and improved slip resistance",
            "Suitable for internal and external floor and wall tiling",
            "Ideal for vitrified, semi-vitrified, and ceramic tiles",
            "Recommended for kitchens, bathrooms, balconies, terraces, and wet areas",
            "Applicable for tile-on-tile and renovation projects",
            "Colour: Grey",
            "Coverage: 3.5 to 4 kg/m², depending on substrate smoothness and trowel size",
            "Shelf Life: 12 months from date of manufacture when stored unopened in a dry place, away from sunlight and moisture",
          ],
        },
        {
          heading: "Compliance Standard",
          bulletPoints: ["Compliant with IS 15477:2019, Type 2"],
        },
        {
          heading: "Technical Characteristics",
          tableData: [
            {
              key: "Base",
              value: "Cement-based with enhanced polymer content",
            },
            { key: "Pot Life", value: "Approx. 4 – 5 hours" },
            { key: "Open Time", value: "Min. 30 minutes" },
            { key: "Adjustability Time", value: "Approx. 15 – 20 minutes" },
            { key: "Curing Time", value: "24 hrs" },
            {
              key: "Bed Thickness",
              value:
                "3-8 mm (Wall: Use thin bed trowel, Floor: Use thick bed trowel)",
            },
            { key: "Temp Resistance", value: "-30 °C to +150 °C" },
            {
              key: "Tensile Adhesion Strength",
              value: "≥ 1.0 N/mm² (Initial)",
            },
          ],
        },
        {
          heading: "Packaging",
          bulletPoints: [
            "20 kg moisture-resistant laminated HDPE bags with inner liner",
          ],
        },
      ],
    },
    {
      heading: "DYBON Tile Adhesive Type 3 – Flexible Heavy-Duty Tile Adhesive",
      sections: [
        {
          heading: "Key Features",
          bulletPoints: [
            "Highly polymer-modified, deformable cement-based adhesive",
            "Excellent flexibility, tensile strength, and durability",
            "Colour: Grey",
            "Coverage: 3.5 to 4 kg/m², depending on tile size and substrate condition",
            "Shelf Life: 12 months from date of manufacture",
          ],
        },
        {
          heading: "Compliance Standard",
          bulletPoints: ["Compliant with IS 15477:2019, Type 3"],
        },
        {
          heading: "Technical Characteristics",
          tableData: [
            { key: "Pot Life", value: "Approx. 4 – 6 hours" },
            { key: "Open Time", value: "Min. 30 minutes" },
            { key: "Adjustability Time", value: "Approx. 20 minutes" },
            { key: "Curing Time", value: "24 hrs" },
            {
              key: "Bed Thickness",
              value:
                "3-8 mm (Wall: Use thin bed trowel, Floor: Use thick bed trowel)",
            },
          ],
        },
        {
          heading: "Applications",
          bulletPoints: [
            "Interior and exterior wall and floor tiling",
            "Ideal for large format tiles, porcelain, and natural stone",
            "Suitable for swimming pools, industrial kitchens, terraces, facades, and high-traffic areas",
          ],
        },
        {
          heading: "Packaging",
          bulletPoints: ["20 kg moisture-resistant HDPE bags with inner liner"],
        },
      ],
    },
    {
      heading:
        "DYBON Tile Adhesive Type 4 – High-Polymer Modified White Cement Adhesive",
      sections: [
        {
          heading: "Key Features",
          bulletPoints: [
            "High-polymer modified white cement adhesive",
            "Ideal for submerged areas, chemical exposure, and surfaces needing strong adhesion and moisture resistance",
            "Colour: White",
            "Coverage: 3.5 to 4 kg/m², depending on tile size and substrate condition",
            "Shelf Life: 12–18 months from date of manufacture",
          ],
        },
        {
          heading: "Compliance Standard",
          bulletPoints: ["Compliant with IS 15477:2019, Type 3"],
        },
        {
          heading: "Technical Characteristics",
          tableData: [
            { key: "Pot Life", value: "120 – 150 minutes" },
            { key: "Open Time", value: "≥ 30 minutes" },
            { key: "Adjustability Time", value: "Approx. 20 minutes" },
            { key: "Curing Time", value: "24 hrs" },
            {
              key: "Bed Thickness",
              value:
                "3-8 mm (Wall: Use thin bed trowel, Floor: Use thick bed trowel)",
            },
          ],
        },
        {
          heading: "Applications",
          bulletPoints: [
            "Interior and exterior wall and floor tiling",
            "Ideal for glass mosaics, metal tiles, resin-backed stones, and chemically sensitive tiles",
            "Suitable for swimming pools, bathrooms, labs, and industrial wet areas",
          ],
        },
        {
          heading: "Packaging",
          bulletPoints: [
            "20 kg moisture-resistant laminated HDPE bags with inner liner",
          ],
        },
      ],
    },
  ],
  "tiles-grout": [
    {
      heading: "DYBON Tiles Grout\nSuperior Joint Filler for Tiles",
      sections: [
        {
          heading: "Key Features",
          bulletPoints: [
            "Cement-based, polymer-modified filler for tile gaps",
            "Strong adhesion, durability, and water resistance for a smooth, lasting finish indoors and outdoors",
            "Excellent adhesion and crack resistance",
            "Water-resistant and non-shrinking",
            "Available in multiple colors for aesthetic finish",
            "Stain and mold resistant for hygiene and easy maintenance",
            "Suitable for ceramic, vitrified, porcelain, mosaic, and natural stone tiles",
          ],
        },
        {
          heading: "Benefits",
          bulletPoints: [
            "Achieves uniform and seamless joints",
            "Enhances tile durability and joint protection",
            "Fast setting and long-lasting finish",
            "Storage: Store in a cool, dry place. Keep bags sealed and away from moisture.",
          ],
        },
        {
          heading: "Packaging",
          bulletPoints: ["1 Kg"],
        },
      ],
    },
  ],
  "epoxy-grout": [
    {
      heading: "DYBON Epoxy Grout",
      sections: [
        {
          heading: "Key Features",
          bulletPoints: [
            "High-performance, 2–3 component system with resin, hardener, and filler",
            "Superior durability, chemical resistance, and waterproofing for all settings",
            "Chemical Resistance",
            "Waterproof",
            "Non-Shrinking",
            "Strong Bond, Durable, Easy Maintenance",
            "Color Stability",
          ],
        },
        {
          heading: "Applications",
          bulletPoints: [
            "Commercial kitchens and restaurants",
            "Bathrooms, showers, swimming pools",
            "Residential tiling (high-moisture or high-traffic areas)",
          ],
        },
        {
          heading: "Benefits",
          bulletPoints: [
            "Long-Lasting: Outperforms cement grout in tough conditions",
            "Hygienic: Resists mold, mildew, and bacteria—ideal for sensitive areas",
            "Cost-Efficient: Reduces maintenance and replacement costs",
            "Versatile Use: Fits walls, floors, counters, and wet zones",
          ],
        },
        {
          heading: "Packaging",
          bulletPoints: ["1 Kg, 5 Kg"],
        },
      ],
    },
  ],
  "grout-admix": [
    {
      heading:
        "DYBON Grout Admix\nHigh-Performance Additive for Enhanced Grout Strength & Durability",
      sections: [
        {
          heading: "Key Features",
          bulletPoints: [
            "Liquid polymer additive for cement-based grouts",
            "Improves strength, flexibility, water resistance, and adhesion for interior and exterior use",
            "Improves bond strength and durability",
            "Enhances water resistance and flexibility",
            "Prevents cracking and shrinkage",
            "Reduces porosity, improving stain resistance",
            "Maintains color consistency",
            "Compatible with all types of cementitious grout",
          ],
        },
        {
          heading: "Applications",
          bulletPoints: [
            "Bathrooms, kitchens, terraces, commercial, industrial flooring, wet areas",
          ],
        },
        {
          heading: "Benefits",
          bulletPoints: [
            "Extends grout life in high-moisture and high-traffic areas",
            "Easier to clean",
            "Provides extra strength for floor, wall, and industrial surfaces",
            "Cost-effective",
          ],
        },
        {
          heading: "Packaging",
          bulletPoints: ["1 ltr"],
        },
      ],
    },
  ],
  "tile-cleaner": [
    {
      heading: "DYBON TILE CLEANER\nSolution for Sparkling Clean Tiles",
      sections: [
        {
          heading: "Key Features",
          bulletPoints: [
            "Liquid cleaner that removes stains, dirt, grease, and deposits from various tile surfaces, restoring shine without damage",
            "Effectively removes oil, grease, and grime",
            "Dissolves lime scale and hard water stains",
            "Suitable for tiles, stone, and grout",
            "Non-corrosive and acid-balanced formula",
            "Eco-friendly and low-odor",
            "Leaves no residue after cleaning",
          ],
        },
        {
          heading: "Applications",
          bulletPoints: [
            "Residential bathrooms, kitchens, and floors",
            "Commercial toilets and lobbies",
            "Hospitals, restaurants, and malls",
            "Swimming pools, terraces, and balconies",
          ],
        },
        {
          heading: "Benefits",
          bulletPoints: [
            "Restores original shine and brightness of tiles",
            "Easy to use for daily or deep cleaning",
            "Maintains hygienic and stain-free tile surfaces",
          ],
        },
        {
          heading: "Packaging",
          bulletPoints: ["1 ltr, 5 ltr"],
        },
      ],
    },
  ],
};
