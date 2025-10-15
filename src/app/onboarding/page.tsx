"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Onboarding() {
  const [company, setCompany] = useState("");
  const [currency, setCurrency] = useState("INR");
  const [tax, setTax] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      await supabase.from("profiles").upsert({
        id: user.id,
        company_name: company,
        currency,
        tax_rate: tax,
      });
      alert("Onboarding saved!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-sm mx-auto mt-20">
      <input
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        placeholder="Currency (e.g., INR, USD)"
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        placeholder="Tax Rate (%)"
        value={tax}
        onChange={(e) => setTax(e.target.value)}
        className="border p-2 rounded"
      />
      <button type="submit" className="bg-primary text-white py-2 rounded">
        Save
      </button>
    </form>
  );
}
