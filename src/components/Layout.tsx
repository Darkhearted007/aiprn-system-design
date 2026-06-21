import { useState } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import {
  Shield, Network, Box, Leaf, Brain, Lock, Database,
  Monitor, Cpu, Users, DollarSign, Map, FileText, Menu, X,
  Activity, Server, Radio
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Executive Overview', icon: Shield },
  { path: '/system-architecture', label: 'System Architecture', icon: Network },
  { path: '/infrastructure', label: 'Infrastructure', icon: Server },
  { path: '/digital-twin', label: 'Digital Twin', icon: Box },
  { path: '/environmental', label: 'Environmental', icon: Leaf },
  { path: '/ai', label: 'AI Architecture', icon: Brain },
  { path: '/cybersecurity', label: 'Cybersecurity', icon: Lock },
  { path: '/data', label: 'Data Architecture', icon: Database },
  { path: '/operations', label: 'Operations Center', icon: Monitor },
  { path: '/hardware', label: 'Hardware BOM', icon: Cpu },
  { path: '/staffing', label: 'Staffing Plan', icon: Users },
  { path: '/financial', label: 'Financial Model', icon: DollarSign },
  { path: '/roadmap', label: 'Roadmap', icon: Map },
  { path: '/investor', label: 'Investor Deliverables', icon: FileText },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? 'w-72' : 'w-0'} transition-all duration-300 bg-slate-900 border-r border-slate-800 flex flex-col overflow-hidden`}
      >
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-emerald-400" />
            <div>
              <h1 className="text-lg font-bold text-white leading-tight">AIPRN</h1>
              <p className="text-xs text-slate-400">African Infrastructure Protection & Resilience Network</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Activity className="w-3 h-3" />
            <span>System Status: Operational</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>Live Architecture Blueprint</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="badge badge-success">MVP Ready</span>
            <span className="badge badge-info">v1.0.0</span>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
