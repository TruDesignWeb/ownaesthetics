import Image from "next/image";
import Link from "next/link";
import Footer from "../components/footer";
import HolidayCountdown from "../components/holiday-countdown";
import styles from "./holiday-shop.module.css";

const products = [
  {
    brand: "Own Aesthetics",
    name: "$25 Stocking-stuffer Gift Card + Free AlumierMD Travel Product",
    description:
      "Come into Own Aesthetics to get your $25 gift card and pick your free travel sized AlumierMD product! Perfect Stocking Stuffers!",
    image: "/assets/images/shop/product1.png",
    alt: "AlumierMD Clear Shield product",
    href: "https://buy.stripe.com/fZueVd7XzaYo2YLcmG4Ja0f",
    action: "Buy Now",
    type: "In-office purchase",
    price: 25,
    external: true,
    day: 1,
    group: "giftcards",
    badge: "Free travel-size product",
  },
  {
    brand: "AlumierMD",
    name: "Lexi’s Favorite! 15% Off MICRODERM POLISH",
    description:
      "Nurse Lexi’s favorite product! Experience the transformative effects of AlumierMD’s MicroDerm Polish, a dual-action exfoliator designed to unveil a smoother, refreshed complexion. Pick up in office at Own Aesthetics 7601 Office Plaza Dr N, Unit 115, West Des Moines. This item is not shipped.",
    image: "/assets/images/shop/product2.webp",
    alt: "AlumierMD MicroDerm Polish tube",
    href: "https://buy.stripe.com/9B64gzb9L3vWgPB1I24Ja01",
    action: "Buy Now",
    type: "In-office pickup",
    price: 64.6,
    originalPrice: 76,
    day: 2,
    group: "favorites",
    badge: "15% off",
  },
  {
    brand: "Dysport",
    name: "Dysport®: 150 Units for the Price 120 Units ($700 Value)",
    description:
      "Get 150 units of Dysport® for the price of 120! Save $140 and get injected by Nurse Beth, who brings 10 years of injecting experience. Your treatment plan and the number of units used are decided with you and your provider at your appointment. You must use all units during the same appointment. Performed at Own Aesthetics, West Des Moines. Book your appointment directly through our online booking system!",
    image: "/assets/images/shop/product3.png",
    alt: "Dysport prescription injectable vial and box",
    href: "https://buy.stripe.com/fZu6oHb9L1nO9n9aey4Ja02",
    action: "Buy Now",
    type: "In-clinic treatment",
    price: 560,
    originalPrice: 700,
    day: 12,
    group: "injectables",
    badge: "30 units included",
  },
  {
    brand: "BOTOX Cosmetic",
    name: "BOTOX® Cosmetic: 50 Units for the Price of 40 ($750 Value)",
    description:
      "Get 50 units of BOTOX® Cosmetic for the price of 40! Save $140 and get injected by Nurse Beth, who brings 10 years of injecting experience. Your treatment plan and the number of units used are decided with you and your provider at your appointment. You must use all units during the same appointment. Performed at Own Aesthetics, West Des Moines. Book your appointment directly through our online booking system!",
    image: "/assets/images/shop/botox-vial.jpeg",
    alt: "BOTOX Cosmetic vial and injection needle",
    imageFit: "contain",
    href: "https://buy.stripe.com/bJe4gz7Xz3vW8j59au4Ja03",
    action: "Buy Now",
    type: "In-clinic treatment",
    price: 560,
    originalPrice: 700,
    day: 12,
    group: "injectables",
    badge: "10 units included",
  },
  {
    brand: "Own Aesthetics",
    name: "Microneedling: Buy 2 Treatments, Get 1 Free! ($1,050 Value)",
    description:
      "Three microneedling treatments for the price of two, a $1,050 value! Microneedling may help improve the look of skin texture and tone, fine lines & wrinkles, pore size, etc. A series of treatments spaced 4-6 weeks apart gives the best-looking results. Performed at Own Aesthetics, West Des Moines. Book your appointment directly through our online booking system!",
    image: "/assets/images/images/istock-skinpen.webp",
    alt: "SkinPen microneedling treatment in progress",
    href: "https://buy.stripe.com/3cI6oHelX2rSgPB72m4Ja04",
    action: "Buy Now",
    type: "In-clinic treatment",
    price: 700,
    originalPrice: 1050,
    day: 11,
    group: "treatments",
    badge: "Buy 2, get 1 free",
  },
  {
    brand: "Own Aesthetics",
    name: "Dermal HA Filler: Buy 1 Syringe, Get the 2nd 50% Off (Price for 2 Syringes) ($1,500 Value)",
    description:
      "Buy one syringe of dermal HA filler and get your second syringe 50% off! Injected by Nurse Beth, who brings more than 10 years of injecting experience. Your filler type and treatment plan are decided with your provider at your appointment. Any price difference or credit will be discussed first and handled at your appointment. You must use both syringes during the same appointment. Performed at Own Aesthetics, West Des Moines. Book your appointment directly through our online booking system!",
    image: "/assets/images/shop/dermal-filler-products.jpg",
    alt: "Restylane and Juvéderm dermal filler product boxes",
    href: "https://buy.stripe.com/6oU4gz0v70jK0QDcmG4Ja05",
    action: "Buy Now",
    type: "In-clinic treatment · Price for 2 syringes",
    price: 1125,
    originalPrice: 1500,
    day: 10,
    group: "injectables",
    badge: "Second syringe 50% off",
  },
  ...[
    { price: 500, bonus: 100, name: "Own Aesthetics $500 Gift Card, + 20% Bonus ($600 value)", href: "https://buy.stripe.com/dRmcN55Pr1nOard4Ue4Ja06" },
    { price: 250, bonus: 50, name: "Own Aesthetics $250 Gift Card + 20% Bonus ($300 value)", href: "https://buy.stripe.com/bJmbJ15PraYo8j586q4Ja07" },
    { price: 125, bonus: 25, name: "Own Aesthetics $125 Gift Card + 20% Bonus ($150 value)", href: "https://buy.stripe.com/bJe14ndhT0jK56TcmG4Ja08" },
  ].map(({ price, bonus, name, href }) => ({
    brand: "Own Aesthetics",
    name,
    description: `Purchase an OWN Aesthetics gift card of $125 or more and receive an additional 20% in bonus value! Your gift card will be emailed within 24 hours of purchase. Bonus value never expires! Gift cards cannot be used to purchase other 12 Days of Christmas offers. To help prevent fraud, gift card orders cannot exceed $1,000 in a 24-hour period.`,
    image: "/assets/images/shop/product7-10.jpeg",
    alt: "Own Aesthetics gift card",
    href,
    action: "Buy gift card",
    type: `+20% bonus added`,
    price,
    external: true,
    day: 9,
    group: "giftcards",
    badge: `+20% bonus`,
  })),
  {
    brand: "Own Aesthetics",
    name: "Buy 2 Chemical Peels and Get 1 FREE! ($450 Value)",
    description:
      "Three chemical peels for the price of two! At each visit, your provider recommends the peel that fits your skin that day and your goals, and you approve it before treatment. If there's a price difference in peels, there will be an adjustment up and you pay the difference, or down and you get a refund or credit. All peels must be used by the same client. Performed at Own Aesthetics, West Des Moines. Book your appointment directly through our online booking system!",
    image: "/assets/images/shop/product10.jpeg",
    alt: "Chemical peel treatment in progress",
    href: "https://buy.stripe.com/fZu7sL4Ln6I86aXgCW4Ja09",
    action: "Buy Now",
    type: "In-clinic treatment",
    price: 300,
    originalPrice: 450,
    day: 8,
    group: "treatments",
    badge: "Buy 2, get 1 free",
  },
  {
    brand: "Own Aesthetics",
    name: "SaltH2O Signature Facial ($350 Value)",
    description:
      "Own Aesthetics SaltH2O Signature Facial! Two professional facial technologies in one treatment: The SaltFacial and AQUAFIRMExs. Start with sea salt exfoliation to smooth away dull surface skin, followed by an AquaFirme XS enzyme polish for a deeper refresh, an infusion of hydrating AquaFirme XS serums, and ultrasound to finish. Regularly $350. Performed at Own Aesthetics, West Des Moines. Book your appointment directly through our online booking system!",
    image: "/assets/images/shop/saltfacial-room.jpg",
    alt: "SaltFacial and AQUAFIRME XS equipment in the Own Aesthetics treatment room",
    imageFit: "cover",
    href: "https://buy.stripe.com/dRmcN55Pr8QggPBaey4Ja0a",
    action: "Buy Now",
    type: "In-clinic treatment",
    price: 295,
    originalPrice: 350,
    day: 7,
    group: "treatments",
    badge: "Save $55",
  },
  {
    brand: "Hydrinity",
    name: "Jen’s Favorite! 30% Off CÉLTHERA Advanced Overnight Repair Cream",
    description:
      "Jen’s favorite product! A rich overnight moisturizer with peptides and ceramides that supports the look of firmer, smoother, more resilient skin while you sleep. Suitable for all skin types. 1.7 oz (50 ml). Pick up in person at Own Aesthetics, 7601 Office Plaza Dr N, Unit 115, West Des Moines. This item is not shipped.",
    image: "/assets/images/shop/product12.webp",
    alt: "Hydrinity Célthera Advanced Overnight Repair Cream bottle",
    href: "https://buy.stripe.com/dRm28r5PraYo8j53Qa4Ja0b",
    action: "Buy Now",
    type: "In-office pickup",
    price: 112,
    originalPrice: 160,
    day: 6,
    group: "favorites",
    badge: "30% off",
  },
  {
    brand: "DE|RIVE",
    name: "Dr. Folkers’ Favorite! 30% Off Daily Hair Support Serum",
    description:
      "Dr. Folkers’s favorite product! DE|RIVE Daily Hair Support Serum is a lightweight, plant-based, hormone-free serum that nourishes the scalp and supports the look of thicker, fuller hair. Take-home bottle for daily use. Pick up in person at Own Aesthetics, 7601 Office Plaza Dr N, Unit 115, West Des Moines. This item is not shipped.",
    image: "/assets/images/shop/product13.webp",
    alt: "DE|RIVE Daily Hair Support Serum bottle",
    href: "https://buy.stripe.com/5kQ4gz1zbd6w9n91I24Ja0c",
    action: "Buy Now",
    type: "In-office pickup",
    price: 84,
    originalPrice: 120,
    day: 5,
    group: "favorites",
    badge: "30% off",
  },
  {
    brand: "Own Aesthetics",
    name: "$100 Off a Syringe of Injectable HA Dermal Filler ($750 Value)",
    description:
      "$100 off one syringe of dermal HA filler! Injected by Nurse Beth, who brings more than 10 years of injecting experience. Your filler type and treatment plan are decided with your provider at your appointment. Any price difference or credit will be discussed first and handled at your appointment. Performed at Own Aesthetics, West Des Moines. Book your appointment directly through our online booking system!",
    image: "/assets/images/shop/dermal-filler-products.jpg",
    alt: "Restylane and Juvéderm dermal filler product boxes",
    href: "https://buy.stripe.com/4gM8wP91DfeEdDp1I24Ja0d",
    action: "Buy Now",
    type: "In-clinic treatment",
    price: 650,
    originalPrice: 750,
    day: 4,
    group: "injectables",
    badge: "Save $100",
  },
  {
    brand: "Hydrinity",
    name: "Beth’s Favorite! 30% Off RetaXome Retinal Boost Treatment Pads",
    description:
      "Nurse Beth’s favorite product! Powerful multi-acid resurfacing meets biomimetic exosome delivered retinal in this high-performance treatment pad designed to optimize renewal, refine texture, and restore radiance—no matter your skin story. Box includes 20 treatment pads. Pick up in person at Own Aesthetics, 7601 Office Plaza Dr N, Unit 115, West Des Moines. This item is not shipped.",
    image: "/assets/images/shop/product15.webp",
    alt: "Hydrinity RetaXome Retinal Boost Treatment Pads box",
    href: "https://buy.stripe.com/bJe9AT3Hjd6wfLx4Ue4Ja0e",
    action: "Buy Now",
    type: "In-office pickup",
    price: 63,
    originalPrice: 90,
    day: 3,
    group: "favorites",
    badge: "30% off",
  },
];

const categories = [
  {
    id: "treatments",
    label: "Facials, Peels & Microneedling",
    shortLabel: "Treatments",
  },
  {
    id: "injectables",
    label: "Botox, Dysport & Filler",
    shortLabel: "Injectables",
  },
  {
    id: "favorites",
    label: "Staff Favorite Skincare",
    shortLabel: "Staff favorites",
  },
  {
    id: "giftcards",
    label: "Christmas Gift Cards",
    shortLabel: "Gift cards",
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

export default function Shop({ embedded = false }) {
  const Wrapper = embedded ? "div" : "main";
  return (
    <>
      <Wrapper className={`${styles.event} ${embedded ? styles.embedded : styles.standalone}`}>
        <div className={styles.announcement}>
          All 12 Christmas offers available online <span aria-hidden="true">·</span> December 5–16
        </div>
        <div className={styles.stripe} aria-hidden="true" />

        {!embedded && (
          <nav className={styles.shopNav} aria-label="Shop categories">
            <Link href="/" className={styles.navBrand} aria-label="Own Aesthetics home">
              <Image
                src="/assets/images/OWN Branding/OWN Final Logos/Print CMYK/Logo Icon/PNG/OWN_Icon_CMYK_Navy.png"
                alt="Own Aesthetics"
                width={52}
                height={52}
              />
            </Link>
            <div className={styles.navLinks}>
              <a href="#treatments">Treatments</a>
              <a href="#injectables">Injectables</a>
              <a href="#favorites">Staff Favorites</a>
              <a href="#giftcards">Gift Cards</a>
              <a href="#how-it-works">How It Works</a>
            </div>
            <button type="button" className={styles.cartButton} aria-label="Cart, 0 items, total $0">
              Cart (0) · $0
            </button>
          </nav>
        )}

        <header className={styles.hero} id="twelve-days-section">
          <div className={styles.snowfall} aria-hidden="true" />
          <div className={styles.heroContent}>
            <Image
              className={styles.heroLogo}
              src="/assets/images/OWN Branding/OWN Final Logos/Print CMYK/Primary Logo/PNG/OWN_Primary Logo_CMYK_White.png"
              alt="Own Aesthetics"
              width={210}
              height={150}
              priority
            />
            <p className={styles.eventDate}>Holiday event · Dec 5 – Dec 16</p>
            <p className={styles.merry}>Merry &amp; Bright</p>
            <h1 className={styles.heroTitle}>12 Days of <em>Christmas</em></h1>
            <p className={styles.heroCopy}>
              Stock up on your favorite medical-grade skincare, bank your 2027 injectables and facial packages, and check everyone off your holiday list. <strong>Available now through December 16</strong>
            </p>
            <HolidayCountdown />
          </div>
        </header>
        <div className={styles.goldRule} aria-hidden="true" />

        <nav className={styles.categoryNav} aria-label="Christmas offer categories">
          <a className={styles.categoryPill} href="#shop-products">All offers · 15 options</a>
          {categories.map((category) => (
            <a className={styles.categoryPill} href={`#${category.id}`} key={category.id}>
              {category.shortLabel} ({products.filter((product) => product.group === category.id).length})
            </a>
          ))}
        </nav>

        <div className={styles.catalog} id="shop-products">
          {categories.map((category) => {
            const categoryProducts = products
              .filter((product) => product.group === category.id)
              .sort((a, b) => a.day - b.day);

            return (
              <section className={styles.category} id={category.id} key={category.id}>
                <h2>{category.label}</h2>
                <div className={styles.productGrid}>
                  {categoryProducts.map((product, index) => (
                    <article className={styles.product} key={`${product.day}-${index}`}>
                      <div className={styles.productTop}>
                        <span className={styles.offerBadge}>{product.badge}</span>
                      </div>
                      <div className={styles.productImage}>
                        <Image
                          src={product.image}
                          alt={product.alt}
                          fill
                          style={{ objectFit: product.imageFit || "contain" }}
                          sizes="(max-width: 700px) 90vw, (max-width: 1050px) 45vw, 30vw"
                        />
                      </div>
                      <p className={styles.brand}>{product.brand}</p>
                      <h3>{product.name}</h3>
                      <p className={styles.description}>{product.description}</p>
                      <div className={styles.priceRow}>
                        <span>{formatPrice(product.price)}</span>
                        {product.originalPrice && (
                          <s aria-label={`Regular price ${formatPrice(product.originalPrice)}`}>
                            {formatPrice(product.originalPrice)}
                          </s>
                        )}
                      </div>
                      <a
                        className={styles.buyButton}
                        href={product.href}
                        target={product.external ? "_blank" : undefined}
                        rel={product.external ? "noopener noreferrer" : undefined}
                        aria-label={`${product.action}: ${product.name}${product.external ? " (opens in a new tab)" : ""}`}
                      >
                        {product.action}
                      </a>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}

          <section className={styles.how} id="how-it-works">
            <div className={styles.stripe} aria-hidden="true" />
            <div className={styles.howContent}>
              <p className={styles.eyebrow}>Easy holiday shopping</p>
              <h2>How the 12 Days event works</h2>
              <div className={styles.steps}>
                <article>
                  <span>1</span>
                  <h3>Choose an offer</h3>
                  <p>Browse any of the twelve offers during December 5–16.</p>
                </article>
                <article>
                  <span>2</span>
                  <h3>Call or shop gift cards</h3>
                  <p>Book treatments and arrange in-office pickup by phone. Gift cards are purchased through Boulevard.</p>
                </article>
                <article>
                  <span>3</span>
                  <h3>Book when you’re ready</h3>
                  <p>Eligible treatments can be booked and received through December 31, 2027.</p>
                </article>
              </div>
            </div>
          </section>

          <section className={styles.terms}>
            <h2>Promotion terms</h2>
            <ul>
              <li>Offers are available December 5–16, 2026. All offers can be purchased during that window.</li>
              <li>Offers cannot be combined with other discounts or promotions. Gift cards cannot be used to purchase 12 Days offers.</li>
              <li>Gift card bonus options are listed at $125, $250, and $500. Gift card orders cannot exceed $1,000 in 24 hours.</li>
              <li>Treatments must be booked and received by December 31, 2027.</li>
              <li>Injectables are prescription treatments provided in office by a licensed medical professional after an in-person assessment.</li>
              <li>Skincare items marked for in-office pickup are not shipped. Prices are in US dollars; tax may be added at checkout.</li>
            </ul>
            <p className={styles.legalLinks}>
              <Link href="/holiday-terms">Terms of Service</Link>
              <span aria-hidden="true">·</span>
              <Link href="/refund">Refund Policy</Link>
              <span aria-hidden="true">·</span>
              <Link href="/privacy">Privacy Policy</Link>
            </p>
          </section>
        </div>
      </Wrapper>
      {!embedded && <Footer />}
    </>
  );
}