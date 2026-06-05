import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, Settings, Coins, Headset } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const nodes = [
  {
    id: "monitor",
    label: "电站监控",
    sublabel: "电站监控",
    desc: "实时数据采集与可视化分析",
    icon: TrendingUp,
    color: "#93C5FD",
    position: { x: 20, y: 20 },
  },
  {
    id: "ops",
    label: "设备运维",
    sublabel: "设备运维",
    desc: "远程诊断与智能预警",
    icon: Settings,
    color: "#C4B5FD",
    position: { x: 80, y: 20 },
  },
  {
    id: "finance",
    label: "财务管理",
    sublabel: "财务管理",
    desc: "收益分析与成本优化",
    icon: Coins,
    color: "#6EE7B7",
    position: { x: 20, y: 80 },
  },
  {
    id: "service",
    label: "售后服务",
    sublabel: "售后服务",
    desc: "7x24小时技术支持",
    icon: Headset,
    color: "#FCD34D",
    position: { x: 80, y: 80 },
  },
];

export default function EcosystemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #f0eef7 0%, #e8f4f8 50%, #f5f0e8 100%)",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-ruipu-void/10 text-ruipu-void/70 text-xs font-mono rounded-full mb-4 border border-ruipu-void/10">
            SMART ECOSYSTEM
          </span>
          <h2 className="text-3xl lg:text-5xl font-display font-light text-ruipu-void mb-4">
            智能能源生态
          </h2>
          <p className="text-ruipu-void/60 text-base max-w-xl mx-auto font-body">
            瑞浦云平台连接电站、设备与运营，实现全链路数字化管理
          </p>
        </div>

        {/* Ecosystem Image + Interactive Overlay */}
        <div
          ref={imageRef}
          className="relative max-w-5xl mx-auto rounded-4xl overflow-hidden opacity-0"
        >
          <img
            src="/images/ecosystem.jpg"
            alt="瑞浦智能能源生态系统"
            className="w-full h-auto"
          />

          {/* Interactive Node Overlays */}
          <div className="absolute inset-0">
            {nodes.map((node) => {
              const Icon = node.icon;
              const isHovered = hoveredNode === node.id;
              return (
                <div
                  key={node.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{
                    left: `${node.position.x}%`,
                    top: `${node.position.y}%`,
                  }}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  <div
                    className={`relative flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-500 ${
                      isHovered
                        ? "bg-white/80 backdrop-blur-md shadow-lg scale-110"
                        : "bg-white/40 backdrop-blur-sm"
                    }`}
                    style={{
                      boxShadow: isHovered
                        ? `0 8px 32px ${node.color}40`
                        : "none",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300"
                      style={{
                        backgroundColor: isHovered
                          ? `${node.color}30`
                          : `${node.color}15`,
                      }}
                    >
                      <Icon
                        className="w-5 h-5 transition-colors duration-300"
                        style={{ color: node.color }}
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-medium text-ruipu-void font-body">
                        {node.sublabel}
                      </p>
                      {isHovered && (
                        <p className="text-[10px] text-ruipu-void/50 mt-1 font-body animate-in fade-in duration-300">
                          {node.desc}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
