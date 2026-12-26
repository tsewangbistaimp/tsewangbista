"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { PackageCheck } from "lucide-react";

type OrderStatus = "idle" | "sending" | "success" | "error";

export default function OrderForm() {
  const router = useRouter();
  const [orderStatus, setOrderStatus] = useState<OrderStatus>("idle");
  const [orderMessage, setOrderMessage] = useState("");

  async function handleOrderSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOrderStatus("sending");
    setOrderMessage("Submitting your order...");

    const form = event.currentTarget;
    const formEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

    if (!formEndpoint) {
      setOrderStatus("error");
      setOrderMessage(
        "Order system is not configured yet. Please set NEXT_PUBLIC_FORMSPREE_ENDPOINT."
      );
      return;
    }

    const formData = new FormData(form);

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new Error(result?.message || "Order could not be submitted.");
      }

      setOrderStatus("success");
      setOrderMessage("Order received. It has been sent to contact@tsewangbista.com.");
      form.reset();
      router.push(`/thank-you?service=${encodeURIComponent("Order Inquiry")}`);
    } catch (error) {
      setOrderStatus("error");
      setOrderMessage(error instanceof Error ? error.message : "Order could not be submitted.");
    }
  }

  return (
    <form className="ui-card hm-form" onSubmit={handleOrderSubmit}>
      <div className="hm-form-grid">
        <label>
          Customer Name
          <input name="customerName" type="text" autoComplete="name" placeholder="Full name" required />
        </label>
        <label>
          Customer Email
          <input name="customerEmail" type="email" autoComplete="email" placeholder="customer@example.com" required />
        </label>
        <label>
          Phone / WhatsApp
          <input name="customerPhone" type="tel" autoComplete="tel" placeholder="+977..." required />
        </label>
        <label>
          Order Type
          <select name="orderType" required defaultValue="">
            <option value="" disabled>
              Select order type
            </option>
            <option value="Shoe Order">Shoe Order</option>
            <option value="Mustang Apple Order">Mustang Apple Order</option>
            <option value="B2B / Wholesale Inquiry">B2B / Wholesale Inquiry</option>
            <option value="AI Marketing / Website Inquiry">AI Marketing / Website Inquiry</option>
            <option value="Other Business Inquiry">Other Business Inquiry</option>
          </select>
        </label>
        <label>
          Product / Service
          <input name="product" type="text" placeholder="Shoes, apples, website, ads..." required />
        </label>
        <label>
          Quantity / Budget
          <input name="quantity" type="text" placeholder="Example: 10 pairs or NPR 50,000" required />
        </label>
      </div>
      <label>
        Delivery Address / Notes
        <textarea name="notes" placeholder="Delivery address, size, product details, deadline, or notes" rows={5} required />
      </label>
      <button className="button primary" type="submit" disabled={orderStatus === "sending"}>
        <PackageCheck size={18} />
        {orderStatus === "sending" ? "Submitting..." : "Submit Order"}
      </button>
      {orderMessage ? (
        <p className={`form-status ${orderStatus === "error" ? "error" : "success"}`} role="status">
          {orderMessage}
        </p>
      ) : null}
    </form>
  );
}
