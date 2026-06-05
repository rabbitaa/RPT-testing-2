import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ResidentialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text content reveal
      gsap.fromTo(
        textRef.current?.querySelectorAll(".reveal-item") || [],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      // Video reveal
      gsap.fromTo(
        videoRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            toggleActions: "play none none none",
          },
        }
      );

      // Flux Typography 3D effect
      const titles = sectionRef.current?.querySelectorAll(".content__title");
      if (titles) {
        const arr = [1, -1, 1, -1];
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".content--scroll",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        titles.forEach((element, i) => {
          const inners = element.querySelectorAll(".content__title-inner");
          tl.fromTo(
            inners,
            {
              transformOrigin: `50% 50% ${-arr[i] * 30}px`,
              rotationX: arr[i] * 15,
              scaleY: 1.5,
              yPercent: arr[i] * 70,
            },
            {
              scaleY: 1,
              rotationX: 0,
              yPercent: 0,
              ease: "power2.inOut",
              delay: 0.05 * i,
              stagger: 0.2 * arr[i],
            },
            0
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    { label: "IP65", desc: "全气候防护等级" },
    { label: "AI 智能", desc: "自适应充放电策略" },
    { label: "6000+", desc: "次循环使用寿命" },
    { label: "WiFi/蓝牙", desc: "远程智能监控" },
  ];

  return (
    <section
      id="residential"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-ruipu-void overflow-hidden"
    >
      {/* Flux Typography Background */}
      <div className="content--scroll absolute inset-0 flex flex-col justify-center items-center pointer-events-none overflow-hidden">
        <h2 className="content__title">
          <span className="content__title-inner">RESIDENTIAL</span>
          <span className="content__title-inner content__title-inner--offset">
            RESIDENTIAL
          </span>
        </h2>
        <h2 className="content__title">
          <span className="content__title-inner">ENERGY</span>
          <span className="content__title-inner content__title-inner--offset">
            ENERGY
          </span>
        </h2>
        <h2 className="content__title">
          <span className="content__title-inner">STORAGE</span>
          <span className="content__title-inner content__title-inner--offset">
            STORAGE
          </span>
        </h2>
        <h2 className="content__title">
          <span className="content__title-inner">SYSTEM</span>
          <span className="content__title-inner content__title-inner--offset">
            SYSTEM
          </span>
        </h2>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="rounded-4xl bg-white/[0.03] border border-white/[0.08] overflow-hidden backdrop-blur-sm">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left: Text Content */}
            <div ref={textRef} className="p-8 lg:p-12 xl:p-16 flex flex-col justify-center">
              <div className="reveal-item">
                <span className="inline-block px-3 py-1 bg-ruipu-flux/10 text-ruipu-flux text-xs font-mono rounded-full mb-6">
                  RESIDENTIAL ESS
                </span>
              </div>
              <h2 className="reveal-item text-3xl lg:text-4xl xl:text-5xl font-display font-light text-white leading-tight mb-6">
                家庭与户用
                <br />
                <span className="text-ruipu-flux">储能解决方案</span>
              </h2>
              <p className="reveal-item text-sm lg:text-base text-dim leading-relaxed mb-8 max-w-md">
                为家庭用户提供从5kWh到40kWh的灵活储能选择，支持壁挂、机架、高压堆叠等多种安装方式，满足不同户型与用电需求
              </p>

              {/* Feature Grid */}
              <div className="grid grid-cols-2 gap-4">
                {features.map((f) => (
                  <div
                    key={f.label}
                    className="reveal-item p-4 rounded-2xl bg-white/[0.04] border border-white/[0.06] hover:border-ruipu-flux/30 transition-colors duration-300"
                  >
                    <div className="text-lg lg:text-xl font-mono font-medium text-ruipu-flux mb-1">
                      {f.label}
                    </div>
                    <div className="text-xs text-dim font-body">{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Video */}
            <div className="relative min-h-[400px] lg:min-h-[600px]">
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-0"
              >
                <source src="/videos/residential-product.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-r from-ruipu-void/40 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
