import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  Package, 
  CreditCard, 
  MessageSquare, 
  BarChart3, 
  Settings, 
  LogOut, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreVertical,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  X,
  Mail,
  Star,
  HelpCircle,
  Trash2
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { cn } from './lib/utils';

// --- Components ---

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all">
    <div className="flex items-center justify-between mb-4">
      <div className={cn("p-3 rounded-xl bg-opacity-10", color.replace('text-', 'bg-'))}>
        <Icon className={cn("w-6 h-6", color)} />
      </div>
      <div className={cn("flex items-center gap-1 text-xs font-bold", change >= 0 ? "text-emerald-400" : "text-red-400")}>
        {change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {Math.abs(change)}%
      </div>
    </div>
    <p className="text-sm text-gray-500 font-medium mb-1">{title}</p>
    <h3 className="text-2xl font-black">{value}</h3>
  </div>
);

export default function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [support, setSupport] = useState<any[]>([]);
  const [siteSettings, setSiteSettings] = useState<any>({});
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, ordersRes, customersRes, productsRes, supportRes, settingsRes, testimonialsRes, faqsRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/orders'),
        fetch('/api/admin/customers'),
        fetch('/api/admin/products'),
        fetch('/api/admin/support'),
        fetch('/api/settings'),
        fetch('/api/testimonials'),
        fetch('/api/faqs')
      ]);

      setStats(await statsRes.json());
      setOrders(await ordersRes.json());
      setCustomers(await customersRes.json());
      setProducts(await productsRes.json());
      setSupport(await supportRes.json());
      setSiteSettings(await settingsRes.json());
      setTestimonials(await testimonialsRes.json());
      setFaqs(await faqsRes.json());
    } catch (err) {
      console.error("Failed to fetch admin data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: siteSettings })
      });
      if (res.ok) {
        alert("Settings saved successfully!");
      }
    } catch (err) {
      alert("Failed to save settings");
    }
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/products/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProduct)
      });
      if (res.ok) {
        setEditingProduct(null);
        fetchData();
        alert("Product updated successfully!");
      }
    } catch (err) {
      alert("Failed to update product");
    }
  };

  const handleSaveFaqs = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/faqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ faqs })
      });
      if (res.ok) alert("FAQs saved successfully!");
    } catch (err) {
      alert("Failed to save FAQs");
    }
  };

  const handleSaveTestimonials = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ testimonials })
      });
      if (res.ok) alert("Testimonials saved successfully!");
    } catch (err) {
      alert("Failed to save testimonials");
    }
  };

  const handleStatusUpdate = async (id: number, status: string) => {
    await fetch('/api/admin/support/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status })
    });
    fetchData();
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'testimonials', label: 'Testimonials', icon: Star },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'support', label: 'Support', icon: MessageSquare },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  if (loading && !stats) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-black/50 backdrop-blur-xl flex flex-col fixed h-full z-50">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
            <BarChart3 className="text-white w-6 h-6" />
          </div>
          <span className="font-black text-xl tracking-tight">AdminPanel</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                activeTab === item.id 
                  ? "bg-white/10 text-white shadow-lg shadow-white/5" 
                  : "text-gray-500 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {/* Top Navbar */}
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-black capitalize">{activeTab}</h1>
            <p className="text-gray-500 text-sm">Welcome back, Admin</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-purple-500 w-64 transition-all"
              />
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10" />
          </div>
        </header>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                  <StatCard title="Total Sales" value={`₹${stats?.cards.totalSales}`} change={12.5} icon={ShoppingBag} color="text-purple-400" />
                  <StatCard title="Total Customers" value={stats?.cards.totalCustomers} change={8.2} icon={Users} color="text-blue-400" />
                  <StatCard title="Today's Revenue" value={`₹${stats?.cards.todayRevenue}`} change={-2.4} icon={CreditCard} color="text-emerald-400" />
                  <StatCard title="Total Orders" value={stats?.cards.totalOrders} change={15.1} icon={Package} color="text-amber-400" />
                  <StatCard title="Support Tickets" value={stats?.cards.pendingSupport} change={0} icon={MessageSquare} color="text-red-400" />
                </div>

                {/* Charts Section */}
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 p-8 rounded-3xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-bold">Revenue Overview</h3>
                      <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs font-bold focus:outline-none">
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                      </select>
                    </div>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={stats?.chartData}>
                          <defs>
                            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#9333ea" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                          <XAxis dataKey="date" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '12px' }}
                            itemStyle={{ color: '#fff' }}
                          />
                          <Area type="monotone" dataKey="revenue" stroke="#9333ea" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                    <h3 className="text-xl font-bold mb-8">Recent Activity</h3>
                    <div className="space-y-6">
                      {stats?.recentOrders.map((order: any) => (
                        <div key={order.id} className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-purple-400">
                            <ShoppingBag className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-bold">{order.customer_name}</p>
                            <p className="text-xs text-gray-500">{order.product_name}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold">₹{order.amount}</p>
                            <p className="text-[10px] text-emerald-400 font-bold uppercase">Success</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => setActiveTab('orders')} className="w-full mt-8 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-bold hover:bg-white/10 transition-all">
                      View All Orders
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                  <h3 className="text-xl font-bold">All Orders</h3>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10"><Filter className="w-4 h-4" /></button>
                    <button className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10"><Download className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-white/10">
                        <th className="px-6 py-4">Order ID</th>
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">Product</th>
                        <th className="px-6 py-4">Amount</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {orders.map((order) => (
                        <tr key={order.id} className="text-sm hover:bg-white/[0.02] transition-colors">
                          <td className="px-6 py-4 font-mono text-xs text-gray-400">#{order.payment_id.split('-')[1]}</td>
                          <td className="px-6 py-4">
                            <p className="font-bold">{order.customer_name}</p>
                            <p className="text-xs text-gray-500">{order.email}</p>
                          </td>
                          <td className="px-6 py-4 text-gray-400">{order.product_name}</td>
                          <td className="px-6 py-4 font-bold">₹{order.amount}</td>
                          <td className="px-6 py-4">
                            <span className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase">Success</span>
                          </td>
                          <td className="px-6 py-4 text-gray-500">{new Date(order.created_at).toLocaleDateString()}</td>
                          <td className="px-6 py-4 text-right">
                            <button className="p-2 hover:bg-white/5 rounded-lg"><MoreVertical className="w-4 h-4" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'customers' && (
              <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                  <h3 className="text-xl font-bold">Customer Database</h3>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white text-sm font-bold hover:bg-purple-500 transition-all">
                    <Download className="w-4 h-4" /> Export List
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-white/10">
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">Interest</th>
                        <th className="px-6 py-4">YouTube Status</th>
                        <th className="px-6 py-4">Last Purchase</th>
                        <th className="px-6 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {customers.map((customer, idx) => (
                        <tr key={idx} className="text-sm hover:bg-white/[0.02] transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-400 font-bold text-xs">
                                {customer.name[0]}
                              </div>
                              <div>
                                <p className="font-bold">{customer.name}</p>
                                <p className="text-xs text-gray-500">{customer.email} • {customer.phone}</p>
                                {customer.country && <p className="text-[10px] text-gray-600 uppercase">{customer.country}</p>}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="max-w-[200px]">
                              <p className="text-xs font-medium text-gray-300 truncate" title={customer.learning_category}>
                                {customer.learning_category}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {customer.has_youtube_channel === 'Yes' ? (
                              <div>
                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase">Yes</span>
                                <p className="text-[10px] text-gray-500 mt-1 truncate max-w-[150px]">{customer.channel_name}</p>
                                {customer.channel_link && (
                                  <a href={customer.channel_link} target="_blank" rel="noreferrer" className="text-[10px] text-purple-400 hover:underline block">View Channel</a>
                                )}
                              </div>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 text-[10px] font-bold uppercase">No</span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-gray-500">{new Date(customer.last_purchase).toLocaleDateString()}</td>
                          <td className="px-6 py-4">
                            <button className="text-purple-400 hover:text-purple-300 text-xs font-bold">Email</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">Manage Products</h3>
                  <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-black hover:bg-gray-200 transition-all">
                    <Plus className="w-5 h-5" /> Add New Product
                  </button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.map((product) => (
                    <div key={product.id} className="p-8 rounded-[32px] bg-white/5 border border-white/10 relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 to-blue-600" />
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-purple-600/20 flex items-center justify-center text-purple-400">
                          <Package className="w-6 h-6" />
                        </div>
                        <button className="p-2 hover:bg-white/5 rounded-lg"><MoreVertical className="w-4 h-4 text-gray-500" /></button>
                      </div>
                      <h4 className="text-xl font-bold mb-2">{product.name}</h4>
                      <p className="text-sm text-gray-500 mb-6">{product.description}</p>
                      <div className="flex items-baseline gap-2 mb-8">
                        <span className="text-3xl font-black">₹{product.price}</span>
                        <span className="text-xs text-gray-500 font-bold uppercase">Digital Product</span>
                      </div>
                      <div className="space-y-2 mb-8">
                        {JSON.parse(product.modules).map((m: string, i: number) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
                            <CheckCircle2 className="w-3 h-3 text-emerald-500" /> {m}
                          </div>
                        ))}
                      </div>
                      <button 
                        onClick={() => setEditingProduct(product)}
                        className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-bold hover:bg-white/10 transition-all"
                      >
                        Edit Product
                      </button>
                    </div>
                  ))}
                </div>

                {/* Edit Product Modal */}
                <AnimatePresence>
                  {editingProduct && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setEditingProduct(null)}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                      />
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-xl bg-zinc-900 border border-white/10 rounded-[32px] p-8 overflow-hidden"
                      >
                        <button onClick={() => setEditingProduct(null)} className="absolute top-6 right-6 p-2 hover:bg-white/5 rounded-full transition-colors">
                          <X className="w-5 h-5" />
                        </button>
                        <h3 className="text-2xl font-black mb-6">Edit Product</h3>
                        <form onSubmit={handleUpdateProduct} className="space-y-4">
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Product Name</label>
                            <input 
                              type="text" 
                              value={editingProduct.name} 
                              onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Price (₹)</label>
                            <input 
                              type="number" 
                              value={editingProduct.price} 
                              onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Description</label>
                            <textarea 
                              value={editingProduct.description} 
                              onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                              rows={3}
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                            />
                          </div>
                          <button type="submit" className="w-full py-4 bg-white text-black rounded-2xl font-black text-lg hover:bg-gray-200 transition-all">
                            Update Product
                          </button>
                        </form>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {activeTab === 'support' && (
              <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                <div className="p-6 border-b border-white/10">
                  <h3 className="text-xl font-bold">Support Tickets</h3>
                </div>
                <div className="divide-y divide-white/5">
                  {support.map((msg) => (
                    <div key={msg.id} className="p-6 hover:bg-white/[0.02] transition-all flex items-start justify-between gap-8">
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold">
                          {msg.user_name[0]}
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-bold">{msg.user_name}</span>
                            <span className="text-xs text-gray-500">{msg.email}</span>
                            <span className="text-[10px] text-gray-600 uppercase tracking-widest">{new Date(msg.created_at).toLocaleString()}</span>
                          </div>
                          <p className="text-gray-400 text-sm mb-4">{msg.message}</p>
                          <div className="flex gap-2">
                            {['Pending', 'Solved', 'Replied'].map((s) => (
                              <button 
                                key={s}
                                onClick={() => handleStatusUpdate(msg.id, s)}
                                className={cn(
                                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all",
                                  msg.status === s 
                                    ? "bg-purple-600 text-white" 
                                    : "bg-white/5 text-gray-500 hover:text-white"
                                )}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold hover:bg-white/10 transition-all">
                        Reply Now
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                    <h3 className="text-xl font-bold mb-8">Sales Performance</h3>
                    <div className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stats?.chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                          <XAxis dataKey="date" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '12px' }}
                            itemStyle={{ color: '#fff' }}
                          />
                          <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                    <h3 className="text-xl font-bold mb-8">Conversion Funnel</h3>
                    <div className="space-y-6">
                      {[
                        { label: 'Website Visits', value: '12,450', percent: 100, color: 'bg-blue-500' },
                        { label: 'Product Clicks', value: '3,210', percent: 25, color: 'bg-purple-500' },
                        { label: 'Add to Cart', value: '1,850', percent: 15, color: 'bg-emerald-500' },
                        { label: 'Successful Sales', value: stats?.cards.totalOrders, percent: 8, color: 'bg-amber-500' },
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-400 font-medium">{item.label}</span>
                            <span className="font-bold">{item.value}</span>
                          </div>
                          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.percent}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">Manage Testimonials</h3>
                  <button 
                    onClick={() => setTestimonials([...testimonials, { name: '', role: '', content: '', rating: 5, avatar: '' }])}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-black hover:bg-gray-200 transition-all"
                  >
                    <Plus className="w-5 h-5" /> Add Testimonial
                  </button>
                </div>
                <form onSubmit={handleSaveTestimonials} className="space-y-6">
                  {testimonials.map((t, idx) => (
                    <div key={idx} className="p-8 rounded-[32px] bg-white/5 border border-white/10 space-y-4 relative">
                      <button 
                        type="button"
                        onClick={() => setTestimonials(testimonials.filter((_, i) => i !== idx))}
                        className="absolute top-6 right-6 p-2 hover:bg-red-500/10 text-red-400 rounded-full transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Name</label>
                          <input 
                            type="text" 
                            value={t.name} 
                            onChange={(e) => {
                              const newT = [...testimonials];
                              newT[idx].name = e.target.value;
                              setTestimonials(newT);
                            }}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Role</label>
                          <input 
                            type="text" 
                            value={t.role} 
                            onChange={(e) => {
                              const newT = [...testimonials];
                              newT[idx].role = e.target.value;
                              setTestimonials(newT);
                            }}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Avatar URL</label>
                        <input 
                          type="text" 
                          value={t.avatar} 
                          onChange={(e) => {
                            const newT = [...testimonials];
                            newT[idx].avatar = e.target.value;
                            setTestimonials(newT);
                          }}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Content</label>
                        <textarea 
                          value={t.content} 
                          onChange={(e) => {
                            const newT = [...testimonials];
                            newT[idx].content = e.target.value;
                            setTestimonials(newT);
                          }}
                          rows={3}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                        />
                      </div>
                    </div>
                  ))}
                  <button type="submit" className="w-full py-4 bg-purple-600 text-white rounded-2xl font-black text-lg hover:bg-purple-700 transition-all">
                    Save All Testimonials
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'faqs' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">Manage FAQs</h3>
                  <button 
                    onClick={() => setFaqs([...faqs, { question: '', answer: '' }])}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-black hover:bg-gray-200 transition-all"
                  >
                    <Plus className="w-5 h-5" /> Add FAQ
                  </button>
                </div>
                <form onSubmit={handleSaveFaqs} className="space-y-6">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="p-8 rounded-[32px] bg-white/5 border border-white/10 space-y-4 relative">
                      <button 
                        type="button"
                        onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))}
                        className="absolute top-6 right-6 p-2 hover:bg-red-500/10 text-red-400 rounded-full transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Question</label>
                        <input 
                          type="text" 
                          value={faq.question} 
                          onChange={(e) => {
                            const newF = [...faqs];
                            newF[idx].question = e.target.value;
                            setFaqs(newF);
                          }}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Answer</label>
                        <textarea 
                          value={faq.answer} 
                          onChange={(e) => {
                            const newF = [...faqs];
                            newF[idx].answer = e.target.value;
                            setFaqs(newF);
                          }}
                          rows={3}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                        />
                      </div>
                    </div>
                  ))}
                  <button type="submit" className="w-full py-4 bg-purple-600 text-white rounded-2xl font-black text-lg hover:bg-purple-700 transition-all">
                    Save All FAQs
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="max-w-4xl space-y-8 pb-20">
                <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                  <h3 className="text-xl font-bold mb-6">Site Content Management</h3>
                  <form onSubmit={handleSaveSettings} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Main Headline</label>
                        <input 
                          type="text" 
                          value={siteSettings.heroHeadline || ''} 
                          onChange={(e) => setSiteSettings({...siteSettings, heroHeadline: e.target.value})}
                          placeholder="Master the Art of Documentary" 
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Hero Subheadline</label>
                        <input 
                          type="text" 
                          value={siteSettings.heroSubheadline || ''} 
                          onChange={(e) => setSiteSettings({...siteSettings, heroSubheadline: e.target.value})}
                          placeholder="Master the art of cinematic storytelling..." 
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Course Price (₹)</label>
                        <input 
                          type="number" 
                          value={siteSettings.coursePrice || ''} 
                          onChange={(e) => setSiteSettings({...siteSettings, coursePrice: e.target.value})}
                          placeholder="99" 
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">WhatsApp Number</label>
                        <input 
                          type="text" 
                          value={siteSettings.whatsappNumber || ''} 
                          onChange={(e) => setSiteSettings({...siteSettings, whatsappNumber: e.target.value})}
                          placeholder="+91 9876543210" 
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Announcement Bar Text</label>
                      <input 
                        type="text" 
                        value={siteSettings.announcementText || ''} 
                        onChange={(e) => setSiteSettings({...siteSettings, announcementText: e.target.value})}
                        placeholder="Limited Time Offer: Get the complete system for just ₹99!" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" 
                      />
                    </div>
                    <button type="submit" className="px-8 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-500 transition-all shadow-lg shadow-purple-500/20">
                      Save Site Settings
                    </button>
                  </form>
                </div>

                <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                  <h3 className="text-xl font-bold mb-6">Security Settings</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Change Admin Password</label>
                      <div className="grid grid-cols-2 gap-4">
                        <input type="password" placeholder="New Password" className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-purple-500" />
                        <button className="bg-white text-black rounded-xl font-bold text-sm hover:bg-gray-200 transition-all">Update Password</button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div>
                        <p className="font-bold">Two-Factor Authentication</p>
                        <p className="text-xs text-gray-500">Add an extra layer of security to your account.</p>
                      </div>
                      <div className="w-12 h-6 bg-purple-600 rounded-full relative">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-lg" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                  <h3 className="text-xl font-bold mb-6">API & Integrations</h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-400">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold">Razorpay API</p>
                          <p className="text-xs text-gray-500">Connected • Live Mode</p>
                        </div>
                      </div>
                      <button className="text-xs font-bold text-purple-400 hover:text-purple-300">Manage Keys</button>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-600/20 rounded-xl flex items-center justify-center text-emerald-400">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold">Email Service</p>
                          <p className="text-xs text-gray-500">Connected • SMTP</p>
                        </div>
                      </div>
                      <button className="text-xs font-bold text-purple-400 hover:text-purple-300">Configure</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
