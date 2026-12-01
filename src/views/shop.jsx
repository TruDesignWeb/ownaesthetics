import Image from "next/image";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import styles from "./shop.module.css";

const products = [
  {
    brand: "AlumierMD",
    name: "The Winter Weekender",
    description:
      "A travel-ready staple for the days when your routine comes along for the ride.",
    image: "/assets/images/shop/AlumierTravelsized.jpeg",
    alt: "AlumierMD travel-size skincare tube",
    href: "https://www.alumiermd.com?code=28FZHTV9",
    action: "Shop AlumierMD",
    type: "Skincare",
  },
  {
    brand: "Hydrinity",
    name: "The Evening Reset",
    description:
      "A small step for a slower evening routine and a fresh start the next morning.",
    image: "/assets/images/shop/RetaXomeRBTP_PDP1.png",
    alt: "Hydrinity Retaxome retinal boost treatment pads box",
    href: "https://hydrinity.com/",
    action: "Shop Hydrinity",
    type: "Skincare",
  },
  {
    brand: "Dysport",
    name: "The Smooth Edit",
    description:
      "A provider-administered option to discuss with our team during a personalized visit.",
    image: "/assets/images/shop/Dysport.jpeg",
    alt: "Dysport prescription injectable vial and box",
    href: "https://www.dysportusa.com/",
    action: "Explore treatment",
    type: "In-clinic treatment",
  },
  {
    brand: "BOTOX Cosmetic",
    name: "The Refined Refresh",
    description:
      "A clinic-based treatment conversation, tailored to your goals and medical history.",
    image: "/assets/images/shop/Botox.jpeg",
    alt: "BOTOX Cosmetic prescription injectable vial",
    href: "https://www.botoxcosmetic.com/",
    action: "Explore treatment",
    type: "In-clinic treatment",
  },
  {
    brand: "Hydrinity",
    name: "The Overnight Comfort",
    description:
      "A comforting final layer for the nights you want your skincare ritual to feel special.",
    image: "/assets/images/shop/celthera.webp",
    alt: "Hydrinity Celthera advanced overnight repair cream bottle",
    href: "https://hydrinity.com/",
    action: "Shop Hydrinity",
    type: "Skincare",
  },
  {
    brand: "AlumierMD",
    name: "The Daily Essential",
    description:
      "An easy everyday addition, made for a routine that stays simple through the season.",
    image: "/assets/images/shop/microderm.webp",
    alt: "AlumierMD skincare tube",
    href: "https://www.alumiermd.com?code=28FZHTV9",
    action: "Shop AlumierMD",
    type: "Skincare",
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
              Skincare orders are completed with each brand. Injectable
              treatments are provided in clinic after consultation.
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
                  <a
                    className={styles.productAction}
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${product.action} — ${product.brand} (opens in a new tab)`}
                  >
                    {product.action} <span aria-hidden="true">↗</span>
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