import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Check,
  Cpu,
  Monitor,
  Smartphone,
  Package,
  Truck,
  Headphones,
  ImageIcon,
  Battery,
  Server,
  Signal,
  HardDrive,
  Container,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const customizations = [
  { label: "Custom Housing", icon: Package },
  { label: "Custom BMS", icon: Cpu },
  { label: "Custom LCD", icon: Monitor },
  { label: "Custom APP", icon: Smartphone },
  { label: "Custom Logo", icon: ImageIcon },
  { label: "Custom Packaging", icon: Package },
  { label: "SKD / CKD", icon: Truck },
  { label: "Technical Support", icon: Headphones },
];

const productImages = [
  { label: "Wall Mounted ESS", icon: Battery },
  { label: "Rack Battery", icon: Server },
  { label: "Telecom Battery", icon: Signal },
  { label: "UPS Battery", icon: HardDrive },
  { label: "Lead Acid Replacement", icon: Battery },
  { label: "AGV Battery", icon: Container },
];

export default function OEMSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.querySelectorAll(".reveal-item") || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        videoRef.current,
        { opacity: 0, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 50%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="oem"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-ruipu-surface"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="reveal-item inline-block px-3 py-1 bg-ruipu-void/10 text-ruipu-void/70 text-xs font-mono rounded-full mb-4 border border-ruipu-void/10">
            OEM & ODM
          </span>
          <h2 className="reveal-item text-3xl lg:text-5xl font-display font-light text-ruipu-void mb-4 max-w-2xl">
            全球领先的储能系统
            <br />
            <span className="font-normal">OEM/ODM 合作伙伴</span>
          </h2>
          <p className="reveal-item text-ruipu-void/60 text-base max-w-xl font-body">
            提供从产品设计、研发到量产的全流程定制化服务，助力客户快速建立自有品牌储能产品线
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Customization List */}
          <div ref={contentRef}>
            <h3 className="reveal-item text-lg font-display font-medium text-ruipu-void mb-6">
              Custom Battery Solutions
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-10">
              {customizations.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="reveal-item flex items-center gap-3 px-4 py-3 bg-ruipu-void/[0.03] rounded-2xl border border-ruipu-void/[0.06] hover:bg-ruipu-void/[0.06] transition-colors duration-300"
                  >
                    <Check className="w-4 h-4 text-ruipu-flux flex-shrink-0" />
                    <Icon className="w-4 h-4 text-ruipu-void/40 flex-shrink-0" />
                    <span className="text-sm text-ruipu-void/80 font-body">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Product Types Grid */}
            <h3 className="reveal-item text-lg font-display font-medium text-ruipu-void mb-4">
              产品类型展示
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {productImages.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="reveal-item flex flex-col items-center gap-2 p-4 bg-ruipu-void/[0.03] rounded-2xl border border-ruipu-void/[0.06] hover:border-ruipu-flux/40 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-ruipu-void/[0.05] flex items-center justify-center group-hover:bg-ruipu-flux/10 transition-colors">
                      <Icon className="w-5 h-5 text-ruipu-void/40 group-hover:text-ruipu-flux transition-colors" />
                    </div>
                    <span className="text-xs text-ruipu-void/60 text-center font-body leading-tight">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Factory Video */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="relative rounded-4xl overflow-hidden aspect-video bg-ruipu-void/[0.05]">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover opacity-0"
                >
                  <source
                    src="/videos/factory-aerial.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
              <p className="mt-4 text-xs text-ruipu-void/40 font-mono text-center">
                瑞浦储能现代化智能制造基地
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
