import { Gem, Package, ShieldCheck, Sparkles } from "lucide-react";

const BADGES = [
  {
    icon: Gem,
    title: "Certified Purity",
    subtitle: "Hallmarked 18k gold & authentic gemstones",
  },
  {
    icon: Package,
    title: "Signature Packaging",
    subtitle: "Complimentary Burgundy velvet keepsake box",
  },
  {
    icon: Sparkles,
    title: "Lifetime Care",
    subtitle: "Complimentary polishing & prong inspection",
  },
  {
    icon: ShieldCheck,
    title: "Insured Delivery",
    subtitle: "Tracked nationwide & international shipping",
  },
];

export default function TrustBadges() {
  return (
    <section className="border-y border-[#D4B499]/60 bg-[#F7F2EC] px-6 py-14 lg:px-10">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {BADGES.map(({ icon: Icon, title, subtitle }) => (
          <div key={title} className="flex flex-col items-center text-center">
            <Icon
              className="h-7 w-7 text-[#C89D54]"
              strokeWidth={1.25}
              aria-hidden="true"
            />
            <h3 className="mt-4 font-serif text-lg text-[#2A1E20]">{title}</h3>
            <p className="mt-1.5 max-w-[15rem] text-xs leading-relaxed text-[#2A1E20]/60">
              {subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}