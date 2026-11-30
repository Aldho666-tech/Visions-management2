"use client";

import React from "react";
import Reveal from "@/components/ui/GsapSlideUpText";

export default function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Guest Places an Order",
      desc: "Guest contacts the Visions Admin to place an order and claim the partnership discount.",
    },
    {
      num: "02",
      title: "Payment & Delivery Confirmation",
      desc: "Admin confirms: (a) preferred payment method (cash or bank transfer), (b) delivery address, (c) estimated delivery fee (Gojek, Grab, or other courier).",
    },
    {
      num: "03",
      title: "Order Sent to Partner",
      desc: "Visions Admin forwards the complete order details to the partner.",
    },
    {
      num: "04",
      title: "Partner Confirmation",
      desc: "Partner confirms: (a) product availability, (b) order acceptance, (c) estimated preparation time (if applicable).",
    },
    {
      num: "05",
      title: "Order Fulfillment",
      desc: "Partner prepares the order; order is delivered to the guest via Gojek, Grab, or another agreed delivery service.",
    },
    {
      num: "06",
      title: "Payment Verification",
      desc: "Visions Admin verifies payment received (cash or bank transfer) and records the completed transaction.",
    },
    {
      num: "07",
      title: "Monthly Reporting",
      desc: "Visions Admin prepares a monthly report covering: total orders, total sales value, discounts provided, payment reconciliation, and any outstanding issues.",
    },
  ];

  return (
    <section id="process" className="bg-[#EFECE6] py-20 text-[#171717] sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <span className="eyebrow text-[#9A7442]">How it works</span>
            <h2 className="mt-5 text-3xl leading-[1.1] sm:text-5xl">How the partnership works</h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-600">
              Every guest order follows a simple, transparent process—from placing an order and
              confirming payment to delivery and monthly reporting.
            </p>
          </Reveal>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6">
          {steps.map((step) => (
            <li key={step.num} className="border-t border-[#171717]/12 last:border-b">
              <Reveal className="grid grid-cols-[3rem_1fr] gap-x-4 py-7 sm:grid-cols-[4rem_1fr]">
                <span className="pt-0.5 text-sm tabular-nums text-[#9A7442]">{step.num}</span>
                <div>
                  <h3 className="text-lg leading-snug sm:text-xl">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">{step.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
