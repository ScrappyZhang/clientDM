import React, { useState, useEffect } from 'react';
import { Sparkles, UserPlus, NotebookPen, Tags, Activity, ChevronRight, BarChart3, Phone, Users, Calendar, FileText, ShieldCheck, Shield, ChevronLeft, ChevronDown, Home, Briefcase, User, Package, Settings, MapPin, Locate, Navigation, Clock, LayoutGrid, ListChecks, ArchiveRestore, UserSearch } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CustomerListPage from './CustomerListPage';

const tools = [
  { icon: UserPlus, label: '新建客户', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: Tags, label: '标签管理', color: 'text-orange-600', bg: 'bg-orange-50' },
  { icon: NotebookPen, label: '客户笔记', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: MapPin, label: '客户地图', color: 'text-indigo-600', bg: 'bg-indigo-50' },
];

const moreTools = [
  { icon: ListChecks, label: '批量管理', color: 'text-purple-600', bg: 'bg-purple-50' },
  { icon: ArchiveRestore, label: '找回已删', color: 'text-teal-600', bg: 'bg-teal-50' },
  { icon: UserSearch, label: '查询身故', color: 'text-slate-600', bg: 'bg-slate-50' },
];

const filters = ['全部', '寿险客户', '准客户', '用户'];

const customerValues = ['全部价值', 'A1', 'A2', 'A3', 'A4', 'B', 'C', 'D', 'E', 'F'];
const customerTypes = ['全部类型', '寿险客户', '准客', '用户'];
const customerTemps = ['全部温度', '冷却', '低温', '中温', '高温'];

const baseGridData: Record<string, { total: number, data: number[][] }> = {
  '寿险客户': { 
    total: 105, 
    data: [
      [1, 4, 8],   // A
      [3, 15, 23], // BC
      [12, 34, 5]  // DEF
    ] 
  },
  '准客户': { 
    total: 57, 
    data: [
      [0, 1, 3],
      [2, 8, 11],
      [8, 20, 4]
    ] 
  },
  '用户': { 
    total: 33, 
    data: [
      [0, 1, 1],
      [1, 4, 6],
      [5, 12, 3]
    ] 
  }
};

const allData = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0]
];
let allTotal = 0;
Object.values(baseGridData).forEach(cat => {
  allTotal += cat.total;
  cat.data.forEach((row, r) => {
    row.forEach((val, c) => {
      allData[r][c] += val;
    });
  });
});

const gridData: Record<string, { total: number, data: number[][] }> = {
  '全部': { total: allTotal, data: allData },
  ...baseGridData
};

const bottomNav = [
  { icon: Home, label: '首页' },
  { icon: Briefcase, label: '展业' },
  { icon: User, label: '客户' },
  { icon: Package, label: '产品' },
  { icon: Settings, label: '管理' },
];

function DimensionCard({ title, tabs, data }: { title: string, tabs: string[], data: {label: string, value: number}[] }) {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  
  // Find max value for scaling
  const maxVal = Math.max(...data.map(d => d.value), 1);
  
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-baseline">
          <h2 className="text-[17px] font-bold text-gray-900">{title}</h2>
          <span className="text-[11px] text-gray-400 ml-2">单位:人</span>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-400" />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-2 scrollbar-hide">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors ${
              activeTab === tab 
                ? 'bg-indigo-50 text-indigo-600' 
                : 'bg-gray-50 text-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="relative h-48 mt-6">
        {/* Background dashed lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-6">
          <div className="w-full border-t border-dashed border-gray-100"></div>
          <div className="w-full border-t border-dashed border-gray-100"></div>
          <div className="w-full border-t border-dashed border-gray-100"></div>
          <div className="w-full border-t border-dashed border-gray-100"></div>
          <div className="w-full border-t border-dashed border-gray-100"></div>
        </div>

        {/* Bars */}
        <div className="absolute inset-0 flex items-end justify-around px-1 pb-6">
          {data.map((item, idx) => {
            const heightPercent = (item.value / maxVal) * 100;
            const finalHeight = item.value === 0 ? 0 : Math.max(heightPercent, 2);
            
            return (
              <div key={idx} className="flex flex-col items-center group w-full h-full justify-end relative">
                <div className="relative w-full flex justify-center h-full items-end">
                  {/* Bar */}
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${finalHeight}%` }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="w-3 sm:w-5 bg-blue-500 rounded-t-[2px] relative"
                  >
                    {/* Value label */}
                    <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-gray-800">
                      {item.value}
                    </span>
                  </motion.div>
                </div>
                {/* X-axis label */}
                <div className="absolute -bottom-6 w-full text-center">
                  <span className="text-[10px] text-gray-500 whitespace-nowrap scale-90 inline-block origin-top">
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MoreDimensionsPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center font-sans">
      <div className="w-full max-w-md bg-gray-50 min-h-screen shadow-2xl overflow-x-hidden flex flex-col relative pb-10">
        {/* Header */}
        <div className="bg-white px-4 py-3 flex items-center sticky top-0 z-50 shadow-sm">
          <button onClick={onBack} className="p-2 -ml-2 text-gray-600">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold text-gray-900 ml-2">更多维度分布图</h1>
        </div>

        {/* Content */}
        <div className="p-3 space-y-3">
          <DimensionCard 
            title="会员等级"
            tabs={['VIP级别', '居家达标客户等级', '康养达标客户等级']}
            data={[
              { label: '黄金', value: 12 },
              { label: '铂金', value: 3 },
              { label: '钻石', value: 1 },
              { label: '金钻', value: 2 },
              { label: '黑钻', value: 0 },
            ]}
          />
          <DimensionCard 
            title="财富分群"
            tabs={['客户价值', '可投资资产']}
            data={[
              { label: 'A1类', value: 2 },
              { label: 'A2类', value: 1 },
              { label: 'A3类', value: 4 },
              { label: 'A4类', value: 2 },
              { label: 'B类', value: 15 },
              { label: 'C类', value: 52 },
              { label: 'D类', value: 26 },
              { label: 'E类', value: 15 },
              { label: 'F类', value: 660 },
            ]}
          />
          <DimensionCard 
            title="持有产品"
            tabs={['持有寿险产品责任类型', '持有寿险产品设计类型', '准客...']}
            data={[
              { label: '寿险', value: 2 },
              { label: '重疾', value: 62 },
              { label: '意外', value: 5 },
              { label: '医疗', value: 12 },
              { label: '财富', value: 32 },
              { label: '养老', value: 1 },
            ]}
          />
          <DimensionCard 
            title="经营深度"
            tabs={['五类客户进度', '当季面访次数', '当季是否阅读建议书']}
            data={[
              { label: '新用户', value: 345 },
              { label: '用户', value: 72 },
              { label: '准客户', value: 14 },
              { label: '客户', value: 74 },
              { label: '忠诚客户', value: 26 },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'more-dimensions' | 'customer-list'>('home');
  const [activeFilter, setActiveFilter] = useState('全部');
  const [activeTab, setActiveTab] = useState('客户库');
  const [activeBottomNav, setActiveBottomNav] = useState('客户');
  const [metricTimeType, setMetricTimeType] = useState<'month' | 'year'>('month');
  const [metricDate, setMetricDate] = useState(new Date(2026, 2)); // 2026年3月
  const [metricFilterValue, setMetricFilterValue] = useState('全部价值');
  const [metricFilterType, setMetricFilterType] = useState('全部类型');
  const [metricFilterTemp, setMetricFilterTemp] = useState('全部温度');
  const [showMoreTools, setShowMoreTools] = useState(false);

  const searchPlaceholders = [
    "搜索：高净值客户",
    "搜索：近期过生日的客户",
    "搜索：即将满期的保单客户",
    "搜索：有理赔记录的客户",
    "搜索：138****1234"
  ];
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % searchPlaceholders.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentData = gridData[activeFilter];

  const handlePrevMonth = () => {
    setMetricDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1));
  };
  const handleNextMonth = () => {
    setMetricDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1));
  };
  const handlePrevYear = () => {
    setMetricDate(prev => new Date(prev.getFullYear() - 1, prev.getMonth()));
  };
  const handleNextYear = () => {
    setMetricDate(prev => new Date(prev.getFullYear() + 1, prev.getMonth()));
  };

  const getMetrics = () => {
    const isYear = metricTimeType === 'year';
    const seed = isYear ? metricDate.getFullYear() : metricDate.getMonth() + 1;
    const mult = isYear ? 12 : 1;
    
    // Create a deterministic modifier based on filters to simulate data changes
    let filterModifier = 1;
    if (metricFilterValue !== '全部价值') filterModifier *= 0.7;
    if (metricFilterType !== '全部类型') filterModifier *= 0.8;
    if (metricFilterTemp !== '全部温度') filterModifier *= 0.6;
    
    return [
      { label: '触客', value: Math.floor((15 + (seed % 5)) * mult * filterModifier) },
      { label: '面访', value: Math.floor((8 + (seed % 4)) * mult * filterModifier) },
      { label: '邀约', value: Math.floor((4 + (seed % 3)) * mult * filterModifier) },
      { label: '建议书', value: Math.floor((2 + (seed % 2)) * mult * filterModifier) },
      { label: '短险出单', value: Math.floor((1 + (seed % 2)) * mult * filterModifier) },
      { label: '长险出单', value: Math.floor((0 + (seed % 2)) * mult * filterModifier) },
    ];
  };
  const metrics = getMetrics();

  if (currentPage === 'more-dimensions') {
    return <MoreDimensionsPage onBack={() => setCurrentPage('home')} />;
  }

  if (currentPage === 'customer-list') {
    return <CustomerListPage onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center font-sans">
      <div className="w-full max-w-md bg-gray-50 min-h-screen shadow-2xl overflow-x-hidden flex flex-col relative">
        
        {/* Sticky Header Container */}
        <div className="sticky top-0 z-40 bg-white rounded-b-3xl shadow-sm">
          {/* Header */}
          <div className="pt-12 pb-0 px-6 flex space-x-8">
            <button 
              onClick={() => setActiveTab('做经营')}
              className={`text-xl pb-3 relative transition-colors ${activeTab === '做经营' ? 'font-bold text-gray-900' : 'font-medium text-gray-400'}`}
            >
              做经营
              {activeTab === '做经营' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-1 bg-indigo-600 rounded-full"></div>}
            </button>
            <button 
              onClick={() => setActiveTab('客户库')}
              className={`text-xl pb-3 relative transition-colors ${activeTab === '客户库' ? 'font-bold text-gray-900' : 'font-medium text-gray-400'}`}
            >
              客户库
              {activeTab === '客户库' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-1 bg-indigo-600 rounded-full"></div>}
            </button>
          </div>

          {/* 1. AI Search */}
          <div className="p-4">
          <div className="relative flex items-center w-full h-12 rounded-2xl bg-white border border-indigo-100 shadow-[0_4px_20px_rgba(99,102,241,0.08)] px-4 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-50/50 via-purple-50/50 to-pink-50/50 opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
            <Sparkles className="w-5 h-5 text-indigo-500 mr-2 relative z-10" />
            <div className="flex-1 relative h-full flex items-center overflow-hidden">
              {!searchValue && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={placeholderIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center pointer-events-none"
                  >
                    <span className="text-sm text-gray-400 truncate">{searchPlaceholders[placeholderIndex]}</span>
                  </motion.div>
                </AnimatePresence>
              )}
              <input 
                type="text" 
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full h-full bg-transparent outline-none text-sm text-gray-700 relative z-10"
              />
            </div>
            <button className="bg-indigo-600 text-white px-4 py-1.5 rounded-xl text-xs font-medium relative z-10 shadow-md hover:bg-indigo-700 transition-colors ml-2">
              搜索
            </button>
          </div>
        </div>
        </div>



        {/* 3. My Customers */}
        <div className="p-5 bg-white mt-3 rounded-3xl shadow-sm mx-3">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center">
                我的客户
              </h2>
              <button 
                onClick={() => setCurrentPage('customer-list')}
                className="flex items-center text-xs text-gray-500 mt-1.5 hover:text-indigo-600 transition-colors group cursor-pointer"
              >
                总计 <span className="text-indigo-600 font-bold text-lg mx-1 group-hover:scale-110 transition-transform">{currentData.total}</span> 人
                <ChevronRight className="w-3 h-3 ml-0.5 text-gray-400 group-hover:text-indigo-500 transition-colors" />
              </button>
            </div>
            <div className="flex space-x-1.5 bg-gray-100 p-1 rounded-xl">
              {filters.map(f => (
                <button 
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${activeFilter === f ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Matrix */}
          <div className="mt-2 relative bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
            <div className="flex">
              {/* Y-axis */}
              <div className="flex flex-col justify-around pr-3 text-[10px] text-gray-400 font-semibold h-56">
                <span>A</span>
                <span>BC</span>
                <span>DEF</span>
              </div>
              
              {/* Grid */}
              <div className="flex-1 grid grid-rows-3 gap-1.5 h-56 relative">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={activeFilter}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 grid grid-rows-3 gap-1.5"
                  >
                    {currentData.data.map((row, rowIndex) => (
                      <div key={rowIndex} className="grid grid-cols-3 gap-1.5">
                        {row.map((cell, colIndex) => {
                          // Calculate opacity based on row: Row 0 (A) is darkest, Row 2 (DEF) is lightest
                          const rowWeight = (2 - rowIndex); // 0, 1, 2
                          const bgOpacity = 0.15 + (rowWeight * 0.25);
                          
                          // Determine base color based on column (Temperature)
                          // colIndex: 0=冷却, 1=低温, 2=中高温
                          let baseColor = '99, 102, 241'; // Default Indigo
                          let textColor = 'text-indigo-900';
                          
                          if (colIndex === 0) {
                            baseColor = '56, 189, 248'; // 冷却 - Sky 400 (Cool Blue)
                            textColor = 'text-sky-900';
                          } else if (colIndex === 1) {
                            baseColor = '251, 191, 36'; // 低温 - Amber 400
                            textColor = 'text-amber-900';
                          } else if (colIndex === 2) {
                            baseColor = '248, 113, 113'; // 中高温 - Red 400
                            textColor = 'text-red-900';
                          }

                          const isDark = bgOpacity > 0.5;
                          const finalTextColor = isDark ? 'text-white' : textColor;
                          
                          return (
                            <motion.div 
                              key={`${rowIndex}-${colIndex}`}
                              onClick={() => setCurrentPage('customer-list')}
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.3, delay: (rowIndex * 3 + colIndex) * 0.03 }}
                              className="rounded-xl flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer hover:ring-2 hover:ring-indigo-300 transition-all"
                              style={{ backgroundColor: `rgba(${baseColor}, ${bgOpacity})` }}
                            >
                              <span className={`text-lg font-bold z-10 ${finalTextColor}`}>
                                {cell}
                              </span>
                            </motion.div>
                          )
                        })}
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            
            {/* X-axis */}
            <div className="flex ml-7 mt-3 text-[10px] text-gray-400 font-semibold">
              <div className="flex-1 text-center">冷却</div>
              <div className="flex-1 text-center">低温</div>
              <div className="flex-1 text-center">中高温</div>
            </div>
          </div>

          <button 
            onClick={() => setCurrentPage('more-dimensions')}
            className="w-full mt-3 py-3 bg-indigo-50/50 border border-indigo-100 rounded-xl text-[13px] text-indigo-600 font-medium flex items-center justify-center hover:bg-indigo-50 transition-colors group"
          >
            <BarChart3 className="w-4 h-4 mr-2 text-indigo-400 group-hover:text-indigo-600 transition-colors" />
            查看更多维度分布图 
            <ChevronRight className="w-4 h-4 ml-1 text-indigo-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Small Tool Entries */}
          <div className="mt-5 pt-5 border-t border-gray-50">
            <div className="grid grid-cols-5 gap-2">
              {tools.map((tool, idx) => (
                <div key={idx} className="flex flex-col items-center cursor-pointer group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-1.5 transition-transform duration-300 group-hover:scale-105 ${tool.bg}`}>
                    <tool.icon className={`w-5 h-5 ${tool.color}`} />
                  </div>
                  <span className="text-[10px] text-gray-500 font-medium">{tool.label}</span>
                </div>
              ))}
              {/* More Tools Entry */}
              <div 
                className="flex flex-col items-center cursor-pointer group"
                onClick={() => setShowMoreTools(!showMoreTools)}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-1.5 transition-transform duration-300 group-hover:scale-105 ${showMoreTools ? 'bg-indigo-100' : 'bg-gray-50 hover:bg-gray-100'}`}>
                  <LayoutGrid className={`w-5 h-5 transition-colors ${showMoreTools ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                </div>
                <span className={`text-[10px] font-medium transition-colors ${showMoreTools ? 'text-indigo-600' : 'text-gray-500'}`}>更多</span>
              </div>
            </div>

            {/* Expanded Tools */}
            <AnimatePresence>
              {showMoreTools && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-gray-50/50">
                    {moreTools.map((tool, idx) => (
                      <div key={idx} className="flex flex-col items-center cursor-pointer group">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-1.5 transition-transform duration-300 group-hover:scale-105 ${tool.bg}`}>
                          <tool.icon className={`w-5 h-5 ${tool.color}`} />
                        </div>
                        <span className="text-[10px] text-gray-500 font-medium whitespace-nowrap">{tool.label}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 3.5 Customer Activity */}
        <div className="p-5 bg-white mt-3 rounded-3xl shadow-sm mx-3">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center">
              客户动态
            </h2>
            <button className="flex items-center bg-indigo-50/80 hover:bg-indigo-100 active:bg-indigo-200 px-2.5 py-1 rounded-xl border border-indigo-100/50 transition-colors cursor-pointer group shadow-sm hover:shadow">
              <span className="text-[11px] font-bold text-indigo-600 mr-1.5 group-hover:text-indigo-700 transition-colors">未读动态</span>
              <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm group-hover:bg-rose-600 transition-colors group-hover:scale-105 transform duration-200">3</span>
            </button>
          </div>

          <div className="space-y-6 relative before:absolute before:inset-y-2 before:left-[7px] before:w-[2px] before:bg-gray-50">
            {/* Activity 1 */}
            <div className="relative pl-6">
              <div className="absolute left-0 top-1.5 w-4 h-4 bg-indigo-100 rounded-full flex items-center justify-center z-10">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
              </div>
              <div className="flex justify-between items-baseline mb-1.5">
                <span className="text-[15px] font-bold text-gray-900">张伟</span>
                <span className="text-[11px] text-gray-400 font-medium tracking-wide">10分钟前</span>
              </div>
              <p className="text-[13px] text-gray-500 leading-relaxed">
                阅读了资讯《添平安25年服务年报》，阅读时长25秒
              </p>
            </div>
            
            {/* Activity 2 */}
            <div className="relative pl-6">
              <div className="absolute left-0 top-1.5 w-4 h-4 bg-indigo-100 rounded-full flex items-center justify-center z-10">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
              </div>
              <div className="flex justify-between items-baseline mb-1.5">
                <span className="text-[15px] font-bold text-gray-900">王静</span>
                <span className="text-[11px] text-gray-400 font-medium tracking-wide">1小时前</span>
              </div>
              <p className="text-[13px] text-gray-500 leading-relaxed">
                浏览了产品e生保惠享，浏览时长30秒
              </p>
            </div>

            {/* Activity 3 */}
            <div className="relative pl-6">
              <div className="absolute left-0 top-1.5 w-4 h-4 bg-indigo-100 rounded-full flex items-center justify-center z-10">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
              </div>
              <div className="flex justify-between items-baseline mb-1.5">
                <span className="text-[15px] font-bold text-gray-900">刘洋</span>
                <span className="text-[11px] text-gray-400 font-medium tracking-wide">4小时前</span>
              </div>
              <p className="text-[13px] text-gray-500 leading-relaxed">
                在金管家使用了保单还款服务，保单号：<br/>P504030302029292
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-50 text-center">
            <button className="text-[13px] font-bold text-gray-400 hover:text-indigo-600 transition-colors">
              查看更多动态
            </button>
          </div>
        </div>

        {/* 4. Key Metrics */}
        <div className="p-5 bg-white mt-4 rounded-3xl shadow-sm mx-3 mb-24">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">关键指标</h2>
              <div className="flex items-center mt-1 text-[11px] text-gray-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>
                数据更新于 00:12
              </div>
            </div>
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
              <button 
                onClick={() => setMetricTimeType('month')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${metricTimeType === 'month' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                月
              </button>
              <button 
                onClick={() => setMetricTimeType('year')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${metricTimeType === 'year' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                年
              </button>
            </div>
          </div>

          {/* Multi-dimensional Filters */}
          <div className="flex space-x-2 overflow-x-auto scrollbar-hide mb-4 pb-1">
            <div className="relative shrink-0">
              <select 
                value={metricFilterValue}
                onChange={(e) => setMetricFilterValue(e.target.value)}
                className="appearance-none bg-gray-50 border border-gray-100 text-gray-600 font-medium text-xs rounded-lg pl-3 pr-7 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500/20 hover:bg-gray-100 transition-colors"
              >
                {customerValues.map(v => <option key={v} value={v}>{v}</option>)}
              </select>
              <ChevronDown className="w-3 h-3 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <div className="relative shrink-0">
              <select 
                value={metricFilterType}
                onChange={(e) => setMetricFilterType(e.target.value)}
                className="appearance-none bg-gray-50 border border-gray-100 text-gray-600 font-medium text-xs rounded-lg pl-3 pr-7 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500/20 hover:bg-gray-100 transition-colors"
              >
                {customerTypes.map(v => <option key={v} value={v}>{v}</option>)}
              </select>
              <ChevronDown className="w-3 h-3 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <div className="relative shrink-0">
              <select 
                value={metricFilterTemp}
                onChange={(e) => setMetricFilterTemp(e.target.value)}
                className="appearance-none bg-gray-50 border border-gray-100 text-gray-600 font-medium text-xs rounded-lg pl-3 pr-7 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500/20 hover:bg-gray-100 transition-colors"
              >
                {customerTemps.map(v => <option key={v} value={v}>{v}</option>)}
              </select>
              <ChevronDown className="w-3 h-3 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {metricTimeType === 'month' && (
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-2 mb-4 border border-gray-100">
              <button onClick={handlePrevMonth} className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors text-gray-500">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-medium text-gray-700">
                {metricDate.getFullYear()}年{metricDate.getMonth() + 1}月
              </span>
              <button onClick={handleNextMonth} className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors text-gray-500">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
          {metricTimeType === 'year' && (
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-2 mb-4 border border-gray-100">
              <button onClick={handlePrevYear} className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors text-gray-500">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-medium text-gray-700">
                {metricDate.getFullYear()}年
              </span>
              <button onClick={handleNextYear} className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors text-gray-500">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="grid grid-cols-3 gap-3">
            {metrics.map((m, idx) => (
              <div key={idx} className="bg-gray-50 rounded-2xl p-4 flex flex-col items-center justify-center border border-gray-100/50 hover:shadow-md transition-shadow cursor-pointer">
                <span className="text-2xl font-bold text-gray-900 mb-1">{m.value}</span>
                <span className="text-[11px] text-gray-500 font-medium">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Bottom Navigation */}
        <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-100 pb-safe z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
          <div className="flex justify-around items-center h-16 px-2">
            {bottomNav.map((item) => {
              const isActive = activeBottomNav === item.label;
              return (
                <button
                  key={item.label}
                  onClick={() => setActiveBottomNav(item.label)}
                  className="flex flex-col items-center justify-center w-full h-full space-y-1 group"
                >
                  <div className={`relative flex items-center justify-center w-10 h-8 rounded-xl transition-colors ${isActive ? 'bg-indigo-50' : 'group-hover:bg-gray-50'}`}>
                    <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                  </div>
                  <span className={`text-[10px] font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        
      </div>
    </div>
  );
}
