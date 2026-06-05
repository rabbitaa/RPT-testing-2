import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Factory, Warehouse } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: "50kWh",
    name: "50kWh ESS",
    title: "Small Commercial Storage",
    icon: Building2,
    applications: ["商铺", "餐厅", "小型工厂", "EPC项目"],
    description: "紧凑型工商业储能系统，适合小型商业场景快速部署",
    highlight: false,
  },
  {
    id: "112kWh",
    name: "112kWh ESS",
    title: "Medium Commercial Storage",
    icon: Warehouse,
    applications: ["酒店", "学校", "办公楼", "工业园区"],
    description: "中型工商业储能解决方案，支持多台并联扩容",
    highlight: false,
  },
  {
    id: "241kWh",
    name: "241kWh / 261kWh ESS",
    title: "Industrial Energy Storage System",
    icon: Factory,
    applications: ["工厂", "微电网", "光储项目", "削峰填谷"],
    description: "旗舰级工业储能系统，最大视觉展示，旗舰产品定位",
    highlight: true,
  },
];

export default function CommercialProducts() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            delay: i * 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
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
      id="commercial"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-ruipu-void"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="inline-block px-3 py-1 bg-ruipu-flux/10 text-ruipu-flux text-xs font-mono rounded-full mb-4">
            COMMERCIAL & INDUSTRIAL
          </span>
          <h2 className="text-3xl lg:text-5xl font-display font-light text-white mb-4">
            工商业储能系统
          </h2>
          <p className="text-dim text-base max-w-xl mx-auto">
            覆盖50kWh至261kWh全容量段，满足不同规模工商业场景的储能需求
          </p>
        </div>

        {/* Product Cards - Horizontal Layout */}
        <div className="space-y-6">
          {products.map((product, i) => {
            const Icon = product.icon;
            return (
              <div
                key={product.id}
                ref={(el) => {
                  if (el) cardsRef.current[i] = el;
                }}
                className={`group relative grid lg:grid-cols-12 gap-6 p-6 lg:p-10 rounded-4xl border transition-all duration-500 hover:-translate-y-0.5 ${
                  product.highlight
                    ? "lg:grid-cols-12 bg-gradient-to-r from-ruipu-flux/5 to-transparent border-ruipu-flux/30 hover:border-ruipu-flux/60"
                    : "bg-white/[0.02] border-white/[0.06] hover:border-white/20"
                }`}
              >
                {/* Left: Icon & Name */}
                <div className="lg:col-span-4 flex flex-col justify-center">
                  <div
                    className={`w-16 h-16 rounded-3xl flex items-center justify-center mb-5 ${
                      product.highlight
                        ? "bg-ruipu-flux/15 text-ruipu-flux"
                        : "bg-white/5 text-white/60"
                    }`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-display font-light text-white mb-2">
                    {product.name}
                  </h3>
                  <p
                    className={`text-sm font-mono ${
                      product.highlight ? "text-ruipu-flux" : "text-dim"
                    }`}
                  >
                    {product.title}
                  </p>
                  {product.highlight && (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-ruipu-flux/15 text-ruipu-flux text-xs font-mono rounded-full w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-ruipu-flux animate-pulse" />
                      FLAGSHIP PRODUCT
                    </div>
                  )}
                </div>

                {/* Middle: Description */}
                <div className="lg:col-span-4 flex flex-col justify-center">
                  <p className="text-white/60 text-sm leading-relaxed font-body">
                    {product.description}
                  </p>
                </div>

                {/* Right: Applications */}
                <div className="lg:col-span-4 flex flex-col justify-center">
                  <p className="text-xs text-dim font-mono uppercase tracking-wider mb-3">
                    适用场景
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {product.applications.map((app) => (
                      <div
                        key={app}
                        className="flex items-center gap-2 px-3 py-2 bg-white/[0.03] rounded-xl border border-white/[0.04]"
                      >
                        <span className="w-1 h-1 rounded-full bg-ruipu-flux/60" />
                        <span className="text-sm text-white/70 font-body">
                          {app}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
