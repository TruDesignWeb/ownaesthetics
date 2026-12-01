"use client";

import React from "react";
import Navbar from "../components/navbar";
import Banner2 from "../components/banner2";
import Footer from "../components/footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

export default function RefundPolicy() {
  useRevealOnScroll();

  return (
    <>
      <Navbar />
      <Banner2
        image="/assets/images/contact.svg"
        title="Return & Refund Policy"
        variant=""
      />

      <div className="[background:#f8f9fa] [padding:80px_0_100px_0] [&_h1]:[font-size:42px] [&_h1]:[font-weight:600] [&_h1]:[text-align:center] [&_h2]:[font-size:22px] [&_h2]:[font-weight:600] [&_h2]:[color:#2d2d2d] [&_h2]:[margin-top:2rem] [&_h2]:[margin-bottom:0.5rem] [&_p]:[font-size:16px] [&_p]:[line-height:1.9] [&_p]:[color:#444] [&_li]:[font-size:16px] [&_li]:[line-height:1.9] [&_li]:[color:#444] [&_ul]:[padding-left:1.5rem] [&_ul]:[margin-bottom:1rem] [&_a]:[color:#9f6048] [&_a]:[text-decoration:underline] max-[768px]:[padding:50px_0_70px_0] max-[768px]:[&_h1]:[font-size:28px] max-[768px]:[&_h2]:[font-size:18px]">
        <div className="[max-width:900px] [width:100%] [padding:40px_50px] [background:white] [border-radius:12px] [box-shadow:0_10px_30px_rgba(0,_0,_0,_0.06)] [margin:0_auto] max-[768px]:[padding:30px_24px]">
          <p><strong>Return &amp; Refund Policy</strong></p>
          <p><strong>Last updated: November 25, 2026</strong></p>
          <p>All 12 Days of Christmas purchases are final sale. Because these are deeply discounted, limited-time offers for professional services, we do not offer cash refunds for a change of mind. The exceptions below are there to keep things fair.</p>

          <h2>Treatments and packages</h2>
          <p><strong>Completed treatments are not refundable.</strong> Results vary and are not guaranteed.</p>
          <p><strong>Unused treatments are not refundable.</strong> If you decide not to use a treatment, the amount you paid can be moved to account credit toward another Own Aesthetics service or product at regular price.</p>
          <p><strong>If you are not a candidate.</strong> If one of our providers determines that a treatment you purchased is not appropriate for you, we will apply the amount you paid for the unused treatment as account credit or, at your request, refund it to your original payment method.</p>
          <p>If we can no longer offer a treatment you purchased, we will offer a comparable treatment, account credit, or a refund of the unused amount.</p>
          <p>After December 31, 2027, unused promotional pricing ends and the amount you paid remains as account credit. Paid credit does not expire.</p>
          <p>Account credit has no cash value and is not redeemable for cash except where required by law.</p>

          <h2>Skincare products</h2>
          <p>Unopened, unused products in original packaging may be returned within 14 days of pickup for exchange or account credit.</p>
          <p>Opened or used products cannot be returned.</p>
          <p>If you have a reaction to a product purchased from us, contact us within 14 days. We will review it with you and may offer an exchange or account credit.</p>

          <h2>Gifts</h2>
          <p>A purchase given as a gift follows this same policy. Any credit or refund goes to the original purchaser unless the purchaser tells us otherwise.</p>

          <h2>Order errors</h2>
          <p>If you were charged twice, charged the wrong amount, or bought the wrong item by mistake, contact us within 14 days of purchase and before booking. We will correct it.</p>

          <h2>How to reach us</h2>
          <p>Call 515-672-1860 or email <a href="mailto:info@ownaesthetics.com">info@ownaesthetics.com</a> with your name and order confirmation. Approved refunds are returned to the original payment method within 7 business days.</p>

          <p><a href="/terms">Read the Terms of Service</a></p>
        </div>
      </div>

      <Footer />
    </>
  );
}
