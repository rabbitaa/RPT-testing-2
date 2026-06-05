import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Wifi, Flame, Layers, Zap, Box } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: "RPES WM1-IP65",
    name: "RPES WM1-IP65",
    capacity: "5.12kWh",
    subtitle: "Wall-Mounted ESS",
    features: ["IP65", "Outdoor", "Built-in Heater", "WiFi & Bluetooth", "6000+ Cycles"],
    markets: ["东南亚", "欧洲户储"],
    icon: Shield,
    highlight: true,
  },
  {
    id: "RPES WM4",
    name: "RPES WM4",
    capacity: "5.12 / 10.24kWh",
    subtitle: "Wall-Mounted ESS",
    features: ["经典壁挂式", "主流市场容量", "高性价比", "OEM友好"],
    markets: ["主推走量产品"],
    icon: Box,
    highlight: false,
  },
  {
    id: "RPES RM2",
    name: "RPES RM2",
    capacity: "Rack-Mounted",
    subtitle: "Rack ESS",
    features: ["机架式设计", "模块化扩展", "家庭储能", "小型工商业"],
    markets: ["EPC客户"],
    icon: Layers,
    highlight: false,
  },
  {
    id: "RPES HVSM1",
    name: "RPES HVSM1",
    capacity: "20~40kWh",
    subtitle: "High Voltage ESS",
    features: ["High Voltage", "Modular Design", "Premium Solution"],
    markets: ["品牌形象产品"],
    icon: Zap,
    highlight: true,
  },
  {
    id: "RPES SMAIO4",
    name: "RPES SMAIO4",
    capacity: "12kW + 20.48kWh",
    subtitle: "All-In-One ESS",
    features: ["Inverter + Battery", "One Cabinet", "Easy Installation", "Off-grid/Hybrid"],
    markets: ["越南市场"],
    icon: Wifi,
    highlight: false,
  },
  {
    id: "RPES GMAIO4",
    name: "RPES GMAIO4",
    capacity: "6kW + 5.12kWh",
    subtitle: "All-In-One ESS",
    features: ["Compact Design", "Entry-Level", "Fast Installation"],
    markets: ["经济型方案"],
    icon: Flame,
    highlight: false,
  },
];

export default function ResidentialProducts() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="residential-products"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-ruipu-void"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="inline-block px-3 py-1 bg-ruipu-flux/10 text-ruipu-flux text-xs font-mono rounded-full mb-4">
            RESIDENTIAL
          </span>
          <h2 className="text-3xl lg:text-5xl font-display font-light text-white mb-4">
            家庭储能产品线
          </h2>
          <p className="text-dim text-base max-w-xl">
            六大核心产品覆盖从入门级到高端全场景户用储能需求
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => {
            const Icon = product.icon;
            return (
              <div
                key={product.id}
                ref={(el) => {
                  if (el) cardsRef.current[i] = el;
                }}
                className={`group relative p-6 lg:p-8 rounded-4xl border transition-all duration-500 hover:-translate-y-1 ${
                  product.highlight
                    ? "bg-ruipu-flux/5 border-ruipu-flux/30 hover:border-ruipu-flux/60"
                    : "bg-white/[0.02] border-white/[0.06] hover:border-white/20"
                }`}
              >
                {/* Highlight Badge */}
                {product.highlight && (
                  <div className="absolute top-4 right-4 px-2 py-0.5 bg-ruipu-flux/20 text-ruipu-flux text-[10px] font-mono rounded-full">
                    RECOMMENDED
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${
                    product.highlight
                      ? "bg-ruipu-flux/15 text-ruipu-flux"
                      : "bg-white/5 text-white/60"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                {/* Product Info */}
                <h3 className="text-xl font-display font-medium text-white mb-1">
                  {product.name}
                </h3>
                <p className="text-ruipu-flux text-sm font-mono mb-1">
                  {product.capacity}
                </p>
                <p className="text-xs text-dim font-body mb-4">
                  {product.subtitle}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {product.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-white/70"
                    >
                      <span className="w-1 h-1 rounded-full bg-ruipu-flux/60" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Markets */}
                <div className="flex flex-wrap gap-2">
                  {product.markets.map((m) => (
                    <span
                      key={m}
                      className="px-2.5 py-1 bg-white/[0.04] text-white/50 text-xs rounded-full font-body"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
