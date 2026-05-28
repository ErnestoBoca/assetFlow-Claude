import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight, TrendingUp } from "lucide-react";
import { AppSidebar, MobileTopBar, MobileBottomNav } from "@/components/AppSidebar";
import ovenImg from "@/assets/industrial-oven.jpg";
import bikeImg from "@/assets/delivery-bike.jpg";
import packagingImg from "@/assets/packaging-machine.jpg";

export const Route = createFileRoute("/assetflow")({
  component: AssetFlowPage,
});

const assets = [
  { name: "Industrial Oven", price: 2100000, img: ovenImg, category: "Baking Equipment" },
  { name: "Packaging Machine", price: 1850000, img: packagingImg, category: "Production Line" },
  { name: "Delivery Bike", price: 1250000, img: bikeImg, category: "Logistics" },
];

const fmt = (n: number) =>
  "₦" + new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(n) + ".00";

function AssetFlowPage() {
  return (
    <div className="min-h-screen flex bg-[#F4F5F7] font-[Inter,system-ui,sans-serif] text-slate-900">
      <AppSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <MobileTopBar />

        <main className="flex-1 px-4 lg:px-8 py-5 lg:py-6 pb-24 lg:pb-6 max-w-6xl w-full">
          <p className="text-sm text-slate-500 flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-[#C8102E]" />
            SME AssetFlow
          </p>
          <h1 className="text-2xl font-bold mt-1 mb-5">Equipment Financing Portal</h1>

          {/* Eligibility card */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5 mb-6">
            <p className="text-xs text-slate-500">Welcome,</p>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Golden Crust Bakery Ltd</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              <div>
                <p className="text-xs text-slate-500 mb-1">Business Category</p>
                <p className="text-sm font-semibold text-slate-800">Food Processing</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Repayment Standing</p>
                <p className="text-sm font-semibold text-emerald-600 flex items-center gap-1.5">
                  Good
                  <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block shadow-[0_0_0_3px_rgba(16,185,129,0.18)]" />
                </p>
              </div>
              <div className="sm:col-span-2 pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-1">Available Limit</p>
                <p className="text-2xl font-bold text-[#C8102E]">{fmt(7000000)}</p>
              </div>
            </div>
          </section>

          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-slate-800">Recommended Assets for You</h2>
            <button className="text-sm text-[#C8102E] font-medium hover:underline">View All</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {assets.map((a) => (
              <article
                key={a.name}
                className="bg-white rounded-2xl border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden hover:shadow-md transition"
              >
                <div className="aspect-[4/3] bg-white flex items-center justify-center overflow-hidden">
                  <img
                    src={a.img}
                    alt={a.name}
                    width={512}
                    height={512}
                    loading="lazy"
                    className="object-contain w-full h-full p-4 mix-blend-multiply"
                  />
                </div>
                <div className="p-4 border-t border-slate-100">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">{a.category}</p>
                  <h3 className="text-sm font-semibold text-slate-900 mt-0.5">{a.name}</h3>
                  <p className="text-lg font-bold text-[#C8102E] mt-2">{fmt(a.price)}</p>
                  <button className="mt-3 inline-flex items-center text-sm text-[#C8102E] font-medium hover:underline">
                    View details <ChevronRight className="h-4 w-4 ml-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </main>

        <MobileBottomNav />
      </div>
    </div>
  );
}
