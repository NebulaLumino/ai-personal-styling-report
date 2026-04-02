"use client";

import { useState } from "react";

export default function PersonalStylingReportPage() {
  const [form, setForm] = useState({
    bodyType: "",
    personalStyle: "",
    lifestyle: "",
    budget: "",
    climate: "",
    existingWardrobeItems: "",
  });
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult(data.result || data.error || "An error occurred.");
    } catch {
      setResult("Failed to generate. Please try again.");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-green-500/20">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center">
              <span className="text-xl">👗</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              AI Personal Styling Report & <span className="text-green-400">Capsule Wardrobe</span>
            </h1>
          </div>
          <p className="text-gray-400 text-sm">Get a personalized styling report and curated 30-piece capsule wardrobe plan</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-green-300 mb-1.5">Body Type</label>
            <select name="bodyType" value={form.bodyType} onChange={handleChange}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-green-500 transition-colors">
              <option value="">Select body type...</option>
              <option>Hourglass</option>
              <option>Pear / Triangle</option>
              <option>Apple / Oval</option>
              <option>Rectangle / Straight</option>
              <option>Inverted Triangle</option>
              <option>Petite</option>
              <option>Tall</option>
              <option>Curvy</option>
              <option>Athletic</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-green-300 mb-1.5">Personal Style</label>
            <input name="personalStyle" value={form.personalStyle} onChange={handleChange}
              placeholder="e.g. Minimalist, Bohemian, Streetwear, Classic, Avant-garde"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors" />
          </div>

          <div>
            <label className="block text-sm font-medium text-green-300 mb-1.5">Lifestyle</label>
            <textarea name="lifestyle" value={form.lifestyle} onChange={handleChange} rows={2}
              placeholder="e.g. Office professional, remote worker, creative freelancer, frequent traveler"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors resize-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-green-300 mb-1.5">Budget</label>
            <select name="budget" value={form.budget} onChange={handleChange}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-green-500 transition-colors">
              <option value="">Select budget...</option>
              <option>Minimal ($500-$1,500)</option>
              <option>Moderate ($1,500-$4,000)</option>
              <option>Comprehensive ($4,000-$8,000)</option>
              <option>Premium ($8,000-$15,000)</option>
              <option>Unlimited</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-green-300 mb-1.5">Climate</label>
            <select name="climate" value={form.climate} onChange={handleChange}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-green-500 transition-colors">
              <option value="">Select climate...</option>
              <option>Hot / Tropical</option>
              <option>Mediterranean / Warm</option>
              <option>Temperate / Four Seasons</option>
              <option>Cold / Nordic</option>
              <option>Arid / Desert</option>
              <option>Mixed / Varies by season</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-green-300 mb-1.5">Existing Wardrobe Items</label>
            <textarea name="existingWardrobeItems" value={form.existingWardrobeItems} onChange={handleChange} rows={3}
              placeholder="List key pieces you already own: e.g. Black tailored blazer, white cotton shirts, dark indigo jeans, leather ankle boots"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors resize-none" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 text-sm tracking-wide shadow-lg shadow-green-900/30">
            {loading ? "Generating Report..." : "Generate Styling Report"}
          </button>
        </form>

        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
          {result ? (
            <pre className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed font-mono">{result}</pre>
          ) : (
            <div className="flex flex-col items-center justify-center h-96 text-gray-500">
              <div className="text-5xl mb-4 opacity-30">✨</div>
              <p className="text-sm text-center">Your personalized styling report<br />will appear here</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
