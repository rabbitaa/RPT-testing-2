import { Mail, MapPin, Phone } from "lucide-react";

export default function FooterSection() {
  return (
    <footer
      id="footer"
      className="relative w-full bg-ruipu-void border-t border-white/[0.06]"
    >
      {/* CTA Banner */}
      <div className="py-20 lg:py-28 text-center border-b border-white/[0.06]">
        <h2 className="text-3xl lg:text-5xl font-display font-light text-white mb-6">
          与瑞浦携手
          <br />
          <span className="text-ruipu-flux">共创储能未来</span>
        </h2>
        <p className="text-dim text-base max-w-md mx-auto mb-8 font-body">
          无论您是寻找储能产品还是 OEM 合作，我们的团队随时准备为您提供专业支持
        </p>
        <a
          href="mailto:contact@rpes-energy.com"
          className="inline-flex items-center gap-2 px-8 py-4 bg-ruipu-flux text-ruipu-void font-medium rounded-full hover:bg-[#c8f05e] transition-colors duration-300 font-body"
        >
          <Mail className="w-4 h-4" />
          联系我们
        </a>
      </div>

      {/* Footer Content */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-ruipu-flux flex items-center justify-center">
                <span className="text-xs font-bold text-ruipu-void font-mono">
                  R
                </span>
              </div>
              <span className="text-lg font-display font-medium text-white">
                瑞浦储能
              </span>
            </div>
            <p className="text-sm text-dim leading-relaxed font-body">
              全球领先的智能储能解决方案提供商，致力于构建零碳世界的能量基石
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-medium text-white mb-5 font-body">
              产品中心
            </h4>
            <ul className="space-y-3">
              {[
                "家庭储能系统",
                "工商业储能",
                "高压储能",
                "一体机 ESS",
                "逆变器",
              ].map((item) => (
                <li key={item}>
                  <span className="text-sm text-dim hover:text-white transition-colors duration-300 cursor-default font-body">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-medium text-white mb-5 font-body">
              服务支持
            </h4>
            <ul className="space-y-3">
              {[
                "OEM/ODM 定制",
                "技术支持",
                "售后服务",
                "产品培训",
                "下载中心",
              ].map((item) => (
                <li key={item}>
                  <span className="text-sm text-dim hover:text-white transition-colors duration-300 cursor-default font-body">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium text-white mb-5 font-body">
              联系方式
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-ruipu-flux mt-0.5 flex-shrink-0" />
                <span className="text-sm text-dim font-body">
                  contact@rpes-energy.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-ruipu-flux mt-0.5 flex-shrink-0" />
                <span className="text-sm text-dim font-body">
                  +86 400-XXX-XXXX
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-ruipu-flux mt-0.5 flex-shrink-0" />
                <span className="text-sm text-dim font-body">
                  中国 · 温州
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/[0.06] py-8">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 font-mono">
            &copy; {new Date().getFullYear()} 瑞浦储能 RPES Energy Storage. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-white/30 hover:text-white/60 transition-colors cursor-pointer font-body">
              隐私政策
            </span>
            <span className="text-xs text-white/30 hover:text-white/60 transition-colors cursor-pointer font-body">
              使用条款
            </span>
            <span className="text-xs text-white/30 hover:text-white/60 transition-colors cursor-pointer font-body">
              网站地图
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
