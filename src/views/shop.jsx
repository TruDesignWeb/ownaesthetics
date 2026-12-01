import Image from "next/image";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import styles from "./shop.module.css";

const products = [
  {
    brand: "Own Aesthetics",
    name: "$25 Stocking-stuffer Gift Card + Free AlumierMD Travel Product",
    description:
      "Come into Own Aesthetics to get your $25 gift card and pick your free travel sized AlumierMD product! Perfect Stocking Stuffers!",
    image: "/assets/images/shop/product1.png",
    alt: "AlumierMD Clear Shield product",
    href: "https://maps.google.com/?q=7601+Office+Plaza+Dr+N+Unit+115+West+Des+Moines+IA+50266",
    action: "Visit Own Aesthetics",
    type: "In-office purchase",
    price: 25,
    external: true,
  },
  {
    brand: "AlumierMD",
    name: "Lexi’s Favorite! 15% Off MICRODERM POLISH",
    description:
      "Nurse Lexi’s favorite product! Experience the transformative effects of AlumierMD’s MicroDerm Polish, a dual-action exfoliator designed to unveil a smoother, refreshed complexion. Pick up in office at Own Aesthetics 7601 Office Plaza Dr N, Unit 115, West Des Moines. This item is not shipped.",
    image: "/assets/images/shop/product2.webp",
    alt: "AlumierMD MicroDerm Polish tube",
    href: "tel:15156721860",
    action: "Call for in-office pickup",
    type: "In-office pickup",
    price: 64.6,
  },
  {
    brand: "Dysport",
    name: "Dysport®: 150 Units for the Price of 120 Units",
    description:
      "Get 150 units of Dysport® for the price of 120! Save $140 and get injected by Nurse Beth, who brings 10 years of injecting experience. Your treatment plan and the number of units used are decided with you and your provider at your appointment. Performed at Own Aesthetics, West Des Moines. Call 515-672-1860 to book your appointment and mention your 12 Days of Christmas purchase.",
    image: "/assets/images/shop/product3.png",
    alt: "Dysport prescription injectable vial and box",
    href: "tel:15156721860",
    action: "Call to book",
    type: "In-clinic treatment",
    price: 560,
  },
  {
    brand: "BOTOX Cosmetic",
    name: "BOTOX® Cosmetic: 50 Units for the Price of 40",
    description:
      "Get 50 units of BOTOX® Cosmetic for the price of 40! Save $140 and get injected by Nurse Beth, who brings 10 years of injecting experience. Your treatment plan and the number of units used are decided with you and your provider at your appointment. Performed at Own Aesthetics, West Des Moines. Call 515-672-1860 to book your appointment and mention your 12 Days of Christmas purchase.",
    image: "/assets/images/shop/product4.png",
    alt: "BOTOX Cosmetic prescription injectable vial",
    href: "tel:15156721860",
    action: "Call to book",
    type: "In-clinic treatment",
    price: 560,
  },
  {
    brand: "Own Aesthetics",
    name: "Microneedling: Buy 2 Treatments, Get 1 Free!",
    description:
      "Three microneedling treatments for the price of two, a $1,050 value! Microneedling may help improve the look of skin texture and tone, fine lines & wrinkles, pore size, etc. A series of treatments spaced 4-6 weeks apart gives the best-looking results. Performed at Own Aesthetics, West Des Moines. Call 515-672-1860 to book your appointment and mention your 12 Days of Christmas purchase.",
    image: "/assets/images/shop/product5.jpeg",
    alt: "Microneedling treatment in progress",
    href: "tel:15156721860",
    action: "Call to book",
    type: "In-clinic treatment",
    price: 700,
  },
  {
    brand: "Own Aesthetics",
    name: "Dermal HA Filler: Buy 1 Syringe, Get the 2nd 50% Off",
    description:
      "Buy one syringe of dermal HA filler and get your second syringe 50% off! Injected by Nurse Beth, who brings more than 10 years of injecting experience. Your filler type and treatment plan are decided with your provider at your appointment. Any price difference or credit will be discussed first and handled at your appointment. Performed at Own Aesthetics, West Des Moines. Call 515-672-1860 to book your appointment and mention your 12 Days of Christmas purchase.",
    image: "/assets/images/shop/product6.jpeg",
    alt: "Juvéderm injectable filler packaging",
    href: "tel:15156721860",
    action: "Call to book",
    type: "In-clinic treatment · Price for 2 syringes",
    price: 1125,
  },
  ...[
    { price: 500, bonus: 100 },
    { price: 250, bonus: 50 },
    { price: 125, bonus: 25 },
  ].map(({ price, bonus }) => ({
    brand: "Own Aesthetics",
    name: "Own Aesthetics Gift Card + 20% Bonus Gift Card",
    description: `Buy an Own Aesthetics gift card of $125 or more and get a bonus gift card worth 20%, free! $125 gets $25, $250 gets $50, $500 gets $100. Your gift card and your $${bonus} bonus card are each emailed within 24 hours of purchase. Bonus cards never expire. Gift cards cannot be used to purchase other 12 Days of Christmas offers. To help prevent fraud, gift card orders cannot exceed $1,000 in a 24-hour period.`,
    image: "/assets/images/shop/product7-10.jpeg",
    alt: "Own Aesthetics gift card",
    href: "https://blvd.me/ownaesthetics/gift-cards",
    action: "Buy gift card",
    type: `$${bonus} bonus gift card included`,
    price,
    external: true,
  })),
  {
    brand: "Own Aesthetics",
    name: "Buy 2 Chemical Peels and Get 1 FREE!",
    description:
      "Three chemical peels for the price of two! At each visit, your provider recommends the peel that fits your skin that day and your goals, and you approve it before treatment. If there’s a price difference in peels, there will be an adjustment up and you pay the difference, or down and you get a refund or credit. All peels must be used by the same client. Performed at Own Aesthetics, West Des Moines. Call 515-672-1860 to book your appointment and mention your 12 Days of Christmas purchase.",
    image: "/assets/images/shop/product10.jpeg",
    alt: "Chemical peel treatment in progress",
    href: "tel:15156721860",
    action: "Call to book",
    type: "In-clinic treatment",
    price: 300,
  },
  {
    brand: "Own Aesthetics",
    name: "SaltH2O Signature Facial",
    description:
      "Own Aesthetics SaltH2O Signature Facial! Two professional facial technologies in one treatment: The SaltFacial and AQUAFIRMExs. Start with sea salt exfoliation to smooth away dull surface skin, followed by an AquaFirme XS enzyme polish for a deeper refresh, an infusion of hydrating AquaFirme XS serums, and ultrasound to finish. Regularly $350. Performed at Own Aesthetics, West Des Moines. Call 515-672-1860 to book your appointment and mention your 12 Days of Christmas purchase.",
    image: "/assets/images/shop/product11.jpeg",
    alt: "SaltH2O facial treatment in progress",
    href: "tel:15156721860",
    action: "Call to book",
    type: "In-clinic treatment",
    price: 295,
  },
  {
    brand: "Hydrinity",
    name: "Jen’s Favorite! 30% Off CÉLTHERA Advanced Overnight Repair Cream",
    description:
      "Jen’s favorite product! A rich overnight moisturizer with peptides and ceramides that supports the look of firmer, smoother, more resilient skin while you sleep. Suitable for all skin types. 1.7 oz (50 ml). Pick up in person at Own Aesthetics, 7601 Office Plaza Dr N, Unit 115, West Des Moines. This item is not shipped.",
    image: "/assets/images/shop/product12.webp",
    alt: "Hydrinity Célthera Advanced Overnight Repair Cream bottle",
    href: "tel:15156721860",
    action: "Call for in-office pickup",
    type: "In-office pickup",
    price: 112,
  },
  {
    brand: "DE|RIVE",
    name: "Dr. Folkers’ Favorite! 30% Off Daily Hair Support Serum",
    description:
      "Dr. Folkers’s favorite product! DE|RIVE Daily Hair Support Serum is a lightweight, plant-based, hormone-free serum that nourishes the scalp and supports the look of thicker, fuller hair. Take-home bottle for daily use. Pick up in person at Own Aesthetics, 7601 Office Plaza Dr N, Unit 115, West Des Moines. This item is not shipped.",
    image: "/assets/images/shop/product13.webp",
    alt: "DE|RIVE Daily Hair Support Serum bottle",
    href: "tel:15156721860",
    action: "Call for in-office pickup",
    type: "In-office pickup",
    price: 84,
  },
  {
    brand: "Own Aesthetics",
    name: "$100 Off a Syringe of Injectable HA Dermal Filler",
    description:
      "$100 off one syringe of dermal HA filler! Injected by Nurse Beth, who brings more than 10 years of injecting experience. Your filler type and treatment plan are decided with your provider at your appointment. Any price difference or credit will be discussed first and handled at your appointment. Performed at Own Aesthetics, West Des Moines. Call 515-672-1860 to book your appointment and mention your 12 Days of Christmas purchase.",
    image: "/assets/images/shop/product14.jpeg",
    alt: "Hyaluronic acid dermal filler product",
    href: "tel:15156721860",
    action: "Call to book",
    type: "In-clinic treatment",
    price: 650,
  },
  {
    brand: "Hydrinity",
    name: "Beth’s Favorite! 30% Off RetaXome Retinal Boost Treatment Pads",
    description:
      "Nurse Beth’s favorite product! Powerful multi-acid resurfacing meets biomimetic exosome delivered retinal in this high-performance treatment pad designed to optimize renewal, refine texture, and restore radiance—no matter your skin story. Box includes 20 treatment pads. Pick up in person at Own Aesthetics, 7601 Office Plaza Dr N, Unit 115, West Des Moines. This item is not shipped.",
    image: "/assets/images/shop/product15.webp",
    alt: "Hydrinity RetaXome Retinal Boost Treatment Pads box",
    href: "tel:15156721860",
    action: "Call for in-office pickup",
    type: "In-office pickup",
    price: 63,
  },
];

export default function Shop() {
  return (
    <>
      <Navbar />
      <main className={styles.shop}>
        <section className={styles.hero} aria-labelledby="shop-title">
          <div className={styles.heroInner}>
            <p className={styles.season}>A seasonal edit from Own Aesthetics</p>
            <h1 id="shop-title">Good things for your skin, all wrapped up.</h1>
            <div className={styles.heroBottom}>
              <p>
                Thoughtful skincare finds and in-clinic favorites for the people
                on your list — yourself included.
              </p>
              <a className={styles.heroLink} href="#shop-products">
                Browse the collection <span aria-hidden="true">↓</span>
              </a>
            </div>
            <span className={styles.heroStamp} aria-hidden="true">
              Holiday
              <br />
              edit
            </span>
          </div>
        </section>

        <section className={styles.catalog} id="shop-products" aria-labelledby="catalog-title">
          <div className={styles.catalogHeading}>
            <div>
              <p className={styles.sectionLabel}>The gift shelf</p>
              <h2 id="catalog-title">A little something for every ritual.</h2>
            </div>
            <p className={styles.catalogNote}>
              Product prices are shown in USD. In-clinic offers require an
              appointment; skincare items marked for pickup are not shipped.
            </p>
          </div>

          <div className={styles.productGrid}>
            {products.map((product, index) => (
              <article className={styles.product} key={product.image}>
                <div className={styles.productImage}>
                  <span className={styles.productNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Image
                    src={product.image}
                    alt={product.alt}
                    width={640}
                    height={640}
                    sizes="(max-width: 700px) 90vw, (max-width: 1050px) 45vw, 30vw"
                  />
                </div>
                <div className={styles.productDetails}>
                  <div className={styles.productMeta}>
                    <span>{product.brand}</span>
                    <span>{product.type}</span>
                  </div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <p className={styles.productPrice}>
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                    }).format(product.price)}
                  </p>
                  <a
                    className={styles.productAction}
                    href={product.href}
                    target={product.external ? "_blank" : undefined}
                    rel={product.external ? "noopener noreferrer" : undefined}
                    aria-label={`${product.action} — ${product.name}${product.external ? " (opens in a new tab)" : ""}`}
                  >
                    {product.action} {product.external && <span aria-hidden="true">↗</span>}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className={styles.giftNote}>
          <span className={styles.giftMark} aria-hidden="true">✳</span>
          <p>Not sure what they’ll love?</p>
          <a href="tel:15156721860">Call us and we’ll help you choose.</a>
        </aside>
      </main>
      <Footer />
    </>
  );
}