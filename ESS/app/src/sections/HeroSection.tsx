import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Video entrance
      gsap.fromTo(
        videoRef.current,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" }
      );
      // Panel entrance
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.3, ease: "power3.out" }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-ruipu-void"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-0"
        style={{ willChange: "transform, opacity" }}
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-ruipu-void via-transparent to-transparent opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-ruipu-void/80 via-transparent to-transparent" />

      {/* Content Panel */}
      <div
        ref={panelRef}
        className="absolute bottom-16 left-6 lg:left-12 xl:left-20 w-[90vw] max-w-[480px] p-8 lg:p-10 rounded-4xl glass-panel opacity-0"
      >
        <h1 className="text-2xl lg:text-4xl font-display font-light text-white leading-tight mb-4">
          构建零碳世界的
          <br />
          能量基石
        </h1>
        <p className="text-sm lg:text-base text-dim leading-relaxed mb-6 font-body">
          从家庭户用光储到大型工商业并离网系统，瑞浦以尖端科技重新定义能源的存储与管理边界
        </p>
        <a
          href="#residential"
          onClick={(e) => {
            e.preventDefault();
            document
              .querySelector("#residential")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 rounded-full text-sm text-white hover:bg-white/10 transition-all duration-300 font-body group"
        >
          探索全系产品
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}
