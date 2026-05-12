import { 
  Bell, 
  ChevronRight, 
  Clock, 
  HelpCircle, 
  LayoutDashboard, 
  LineChart, 
  Mail, 
  Menu, 
  MoreHorizontal, 
  PieChart, 
  Search, 
  Settings, 
  ShieldCheck, 
  Smartphone, 
  Sun, 
  TrendingUp, 
  User, 
  Wallet,
  ArrowUpRight,
  Target,
  FileText,
  DollarSign,
  Users
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from './lib/utils';
import { useState } from 'react';

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active = false, hasSubmenu = false }: { icon: any, label: string, active?: boolean, hasSubmenu?: boolean }) => (
  <div className={cn(
    "flex items-center justify-between px-4 py-3 cursor-pointer transition-colors group",
    active ? "bg-amber-500/10 text-amber-500" : "text-gray-400 hover:bg-gray-800 hover:text-white"
  )}>
    <div className="flex items-center gap-3">
      <div className={cn("p-1.5 rounded-lg", active ? "bg-amber-500 text-black" : "bg-gray-800 group-hover:bg-gray-700")}>
        <Icon size={18} />
      </div>
      <span className="font-medium text-sm">{label}</span>
    </div>
    {hasSubmenu && <ChevronRight size={14} className="opacity-50" />}
  </div>
);

const Card = ({ children, className, title, subtitle, rightElement }: { children: React.ReactNode, className?: string, title?: string, subtitle?: string, rightElement?: React.ReactNode }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn("bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden", className)}
  >
    {(title || rightElement) && (
      <div className="px-5 py-4 flex items-center justify-between border-b border-[#2a2a2a]">
        <div>
          <h3 className="font-semibold text-white text-sm">{title}</h3>
          {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        </div>
        {rightElement}
      </div>
    )}
    <div className="p-5">
      {children}
    </div>
  </motion.div>
);

const ProductItem = ({ label, isNew = false }: { label: string, isNew?: boolean }) => (
  <div className="flex items-center justify-between p-3 rounded-lg bg-[#242424] hover:bg-[#2a2a2a] transition-colors cursor-pointer group">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-[#333] flex items-center justify-center group-hover:bg-[#444]">
        <FileText size={16} className="text-gray-400" />
      </div>
      <span className="text-sm font-medium text-gray-300">{label}</span>
    </div>
    {isNew && <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded font-bold uppercase">Mới</span>}
  </div>
);

// --- Main App ---

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-gray-300 font-sans selection:bg-amber-500/30">
      {/* Top Navbar */}
      <nav className="h-16 border-b border-[#2a2a2a] bg-[#141414] sticky top-0 z-50 px-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-black font-black text-xl italic">
              VND
            </div>
            <div className="hidden md:block">
              <span className="block text-white font-bold leading-none text-lg">MY DGO</span>
              <span className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">Wisdom to Wealth</span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-6">
            <span className="text-sm text-gray-400">Tổng đài: <b className="text-white">1900545409</b></span>
            <HelpCircle size={18} className="text-gray-500 hover:text-white cursor-pointer" />
            <div className="flex items-center gap-1 cursor-pointer">
              <div className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-[8px] text-white overflow-hidden font-bold">VN</div>
              <ChevronRight size={14} className="rotate-90 text-gray-500" />
            </div>
            <Sun size={18} className="text-amber-500 cursor-pointer" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-4 border-r border-[#2a2a2a] pr-4 mr-2">
            <Mail size={18} className="text-gray-500 hover:text-white cursor-pointer" />
            <div className="relative">
              <Bell size={18} className="text-gray-500 hover:text-white cursor-pointer" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-[#141414]"></div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 py-1.5 px-3 rounded-full bg-[#1c1c1c] border border-[#2a2a2a] cursor-pointer hover:bg-[#252525] transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-black font-bold text-xs">
              HH
            </div>
            <div className="hidden md:block text-left">
              <p className="text-white text-xs font-semibold leading-none">HOÀNG THỊ THU HIỀN</p>
              <p className="text-[10px] text-gray-500 mt-0.5">Premium Client</p>
            </div>
            <ChevronRight size={14} className="rotate-90 text-gray-500" />
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Left Sidebar */}
        <aside className={cn(
          "w-64 border-r border-[#2a2a2a] bg-[#141414] h-[calc(100vh-64px)] overflow-y-auto sticky top-16 hidden md:block"
        )}>
          <div className="py-2">
            <div className="px-4 py-2 mt-2">
              <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest px-2 mb-2">Chính</p>
              <SidebarItem icon={LayoutDashboard} label="My DGO" active />
              <SidebarItem icon={ShieldCheck} label="Sản phẩm dịch vụ" hasSubmenu />
              <SidebarItem icon={FileText} label="Báo cáo" hasSubmenu />
              <SidebarItem icon={DollarSign} label="Giao dịch tiền" hasSubmenu />
              <SidebarItem icon={Users} label="Dịch vụ chuyên gia" />
            </div>

            <div className="px-4 py-2 mt-4">
              <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest px-2 mb-2">Tiện ích</p>
              <div className="grid grid-cols-2 gap-2 px-2">
                <div className="p-3 bg-gray-800/50 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer border border-[#2a2a2a]">
                  <TrendingUp size={20} className="text-amber-500" />
                  <span className="text-[10px] font-medium text-gray-400 text-center">Bảng giá</span>
                </div>
                <div className="p-3 bg-gray-800/50 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer border border-[#2a2a2a]">
                  <Settings size={20} className="text-amber-500" />
                  <span className="text-[10px] font-medium text-gray-400 text-center">Stockbook</span>
                </div>
              </div>
            </div>

            {/* Promo Banner */}
            <div className="p-4 mt-6">
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-4 relative overflow-hidden group cursor-pointer">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-3xl -mr-8 -mt-8 group-hover:scale-150 transition-transform"></div>
                <p className="text-black font-bold text-sm leading-tight relative">Tối ưu tiền vượt trội với DCASH GROW</p>
                <div className="mt-4 flex items-center gap-1 text-black font-black text-xs relative">
                  TÌM HIỂU NGAY <ArrowUpRight size={14} />
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 bg-[#0e0e0e]">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Top Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Profile Card */}
              <Card className="lg:col-span-3" title="HOÀNG THỊ THU HIỀN" rightElement={<p className="text-amber-500 text-xs font-medium cursor-pointer">Cập nhật</p>}>
                <div className="space-y-6">
                  <div className="flex items-start gap-3 p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                    <Target size={20} className="text-amber-500 mt-1" />
                    <div>
                      <p className="text-xs text-gray-500">La bàn đầu tư</p>
                      <p className="text-sm font-semibold text-white">Khẩu vị rủi ro</p>
                      <span className="inline-block mt-2 px-2 py-0.5 bg-green-500/10 text-green-500 text-[10px] font-bold rounded uppercase">Mạo hiểm</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Chuyên gia đồng hành</p>
                    <div className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-xs">PX</div>
                        <div>
                          <p className="text-sm font-medium text-white group-hover:text-amber-500 transition-colors">Phạm Thị Xoan</p>
                          <p className="text-[10px] text-gray-500">Chuyên gia DBA</p>
                        </div>
                      </div>
                      <ChevronRight size={14} className="text-gray-600" />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Portfolio Summary */}
              <Card 
                className="lg:col-span-5" 
                title="Tất cả" 
                rightElement={
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-medium cursor-pointer">
                    Chi tiết <ChevronRight size={14} />
                  </div>
                }
              >
                <div className="grid grid-cols-2 gap-8 items-center">
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                        NAV <HelpCircle size={12} />
                      </div>
                      <p className="text-2xl font-mono font-bold text-white tracking-tighter">*********** VND</p>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 py-1.5 px-2 bg-amber-500 text-black text-xs font-bold rounded-lg hover:bg-amber-400 transition-colors flex items-center justify-center gap-1">
                        <ArrowUpRight size={14} /> Nộp tiền
                      </button>
                      <button className="flex-1 py-1.5 px-2 bg-gray-800 text-white text-xs font-bold rounded-lg hover:bg-gray-700 transition-colors">
                        Chuyển tiền
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#2a2a2a]">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase">Tài sản</p>
                        <p className="text-sm font-semibold">***********</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase">Nợ & Phí</p>
                        <p className="text-sm font-semibold">***</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border-[10px] border-[#2a2a2a] relative">
                      <div className="absolute inset-0 border-[10px] border-amber-500 rounded-full" style={{ clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 50% 100%)' }}></div>
                    </div>
                    <div className="absolute flex flex-col items-center">
                      <PieChart size={24} className="text-gray-600" />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Right Column (DCash & IPO) */}
              <div className="lg:col-span-4 space-y-6">
                {/* DCash Card */}
                <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
                      <Wallet size={24} className="text-amber-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">DCash Grow</h4>
                      <p className="text-xs text-gray-500">Tối ưu tiền vượt trội</p>
                    </div>
                  </div>
                  <button className="bg-amber-500/10 text-amber-500 border border-amber-500/30 px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-amber-500 hover:text-black transition-all">
                    Truy cập
                  </button>
                </div>

                {/* NEW SECTION: Đăng ký IPO */}
                <Card 
                  className="border-amber-500/30 ring-1 ring-amber-500/10" 
                  title="Đăng ký IPO" 
                  subtitle="Cơ hội sở hữu cổ phiếu sớm"
                  rightElement={
                    <div className="px-2 py-0.5 bg-amber-500 text-black text-[10px] font-black rounded uppercase animate-pulse">
                      Hot
                    </div>
                  }
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between group cursor-pointer p-2 rounded-lg hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                          <TrendingUp size={18} className="text-blue-500" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">VNDirect Securities</p>
                          <p className="text-[10px] text-gray-500">Mã: VND | SL: 10,000,000 CP</p>
                        </div>
                      </div>
                      <ChevronRight size={16} className="text-gray-600 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
                    </div>
                    
                    <button className="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-black font-black text-sm rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                      ĐĂNG KÝ NGAY <ChevronRight size={16} />
                    </button>
                  </div>
                </Card>
              </div>

            </div>

            {/* Product Catalog Section */}
            <Card title="Danh mục Sản phẩm Dịch vụ" className="bg-[#141414]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* DTRADE */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#2a2a2a]">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                      <LineChart size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">DTRADE</h4>
                      <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">Giao dịch chủ động</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <ProductItem label="Cổ phiếu" />
                    <ProductItem label="Phái sinh" />
                    <ProductItem label="Chứng quyền" />
                    <ProductItem label="Giao dịch ký quỹ" />
                  </div>
                </div>

                {/* DINVEST */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#2a2a2a]">
                    <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center text-white">
                      <DollarSign size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">DINVEST</h4>
                      <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">Đầu tư ổn định</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <ProductItem label="DBond" />
                    <ProductItem label="VBond" />
                    <ProductItem label="Quỹ mở cổ phiếu" />
                    <ProductItem label="Quỹ mở trái phiếu" />
                    <ProductItem label="Quỹ cân bằng" />
                  </div>
                </div>

                {/* DSIP */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#2a2a2a]">
                    <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center text-white">
                      <Target size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">DSIP</h4>
                      <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Kế hoạch tài chính</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <ProductItem label="DSIP - Đầu tư định kỳ" isNew />
                    <ProductItem label="Tích sản mục tiêu" />
                  </div>
                </div>
              </div>
            </Card>

            {/* Footer Bottom Info */}
            <div className="flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-600 pb-8 px-2 uppercase font-bold tracking-widest gap-4">
              <div className="flex items-center gap-4">
                <span className="hover:text-white cursor-pointer">Tin liên quan</span>
                <span className="hover:text-white cursor-pointer">Tất cả bài viết</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-amber-500">Cộng đồng đầu tư Stockbook</span>
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <button className="w-12 h-12 bg-gray-800 text-amber-500 rounded-full flex items-center justify-center shadow-2xl hover:bg-gray-700 transition-colors border border-[#2a2a2a]">
          <Search size={24} />
        </button>
        <button className="w-12 h-12 bg-amber-500 text-black rounded-full flex items-center justify-center shadow-2xl hover:bg-amber-400 transition-colors">
          <MoreHorizontal size={24} />
        </button>
      </div>
    </div>
  );
}
