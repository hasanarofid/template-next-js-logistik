'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Package, 
  Truck, 
  Users, 
  BarChart3, 
  Settings, 
  FileText,
  MapPin,
  Calendar,
  Bell,
  ChevronLeft,
  ChevronRight,
  LogIn
} from 'lucide-react';
import Logo from '../ui/Logo';

const menuItems = [
  {
    title: 'Dashboard',
    icon: Home,
    href: '/',
  },
  {
    title: 'Pengiriman',
    icon: Truck,
    href: '/pengiriman',
    children: [
      { title: 'Daftar Pengiriman', href: '/pengiriman/daftar' },
      { title: 'Buat Pengiriman', href: '/pengiriman/buat' },
      { title: 'Detail Pengiriman', href: '/pengiriman/PKT001' },
    ]
  },
  {
    title: 'Inventori',
    icon: Package,
    href: '/inventori',
    children: [
      { title: 'Stok Barang', href: '/inventori/stok' },
      { title: 'Masuk Barang', href: '/inventori/masuk' },
      { title: 'Keluar Barang', href: '/inventori/keluar' },
    ]
  },
  {
    title: 'Pelanggan',
    icon: Users,
    href: '/pelanggan',
  },
  {
    title: 'Lokasi',
    icon: MapPin,
    href: '/lokasi',
  },
  {
    title: 'Laporan',
    icon: FileText,
    href: '/laporan',
    children: [
      { title: 'Laporan Pengiriman', href: '/laporan/pengiriman' },
      { title: 'Laporan Inventori', href: '/laporan/inventori' },
      { title: 'Laporan Keuangan', href: '/laporan/keuangan' },
    ]
  },
  {
    title: 'Analitik',
    icon: BarChart3,
    href: '/analitik',
  },
  {
    title: 'Kalender',
    icon: Calendar,
    href: '/kalender',
  },
  {
    title: 'Pengaturan',
    icon: Settings,
    href: '/pengaturan',
  },
  {
    title: 'Login',
    icon: LogIn,
    href: '/login',
  },
];

const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const pathname = usePathname();

  // Auto-expand parent menu when child is active
  React.useEffect(() => {
    const activeParent = menuItems.find(item => 
      item.children?.some(child => child.href === pathname)
    );
    
    if (activeParent && !expandedItems.includes(activeParent.title)) {
      setExpandedItems(prev => [...prev, activeParent.title]);
    }
  }, [pathname, expandedItems]);

  const toggleItem = (title: string) => {
    setExpandedItems(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [title] // Only keep the current menu open
    );
  };

  const isActive = (href: string) => pathname === href;
  const isChildActive = (children: any[]) => 
    children?.some(child => pathname === child.href);

  return (
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <Logo size="sm" showText={!collapsed} />
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const hasChildren = item.children && item.children.length > 0;
            const isExpanded = expandedItems.includes(item.title);
            const active = isActive(item.href) || isChildActive(item.children || []);

            return (
              <div key={item.title}>
                {hasChildren ? (
                  <button
                    onClick={() => toggleItem(item.title)}
                    className={`w-full sidebar-item ${active ? 'active' : ''}`}
                  >
                    <Icon size={20} className="mr-3" />
                    {!collapsed && (
                      <>
                        <span className="flex-1 text-left">{item.title}</span>
                        <ChevronRight 
                          size={16} 
                          className={`transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                        />
                      </>
                    )}
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`w-full sidebar-item ${active ? 'active' : ''}`}
                  >
                    <Icon size={20} className="mr-3" />
                    {!collapsed && (
                      <span className="flex-1 text-left">{item.title}</span>
                    )}
                  </Link>
                )}

                {/* Submenu */}
                {hasChildren && !collapsed && isExpanded && (
                  <div className="ml-8 mt-2 space-y-1">
                    {item.children?.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block px-4 py-2 text-sm text-gray-600 rounded-lg hover:bg-primary-50 hover:text-primary-700 transition-colors ${
                          isActive(child.href) ? 'bg-primary-50 text-primary-700' : ''
                        }`}
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        {/* <div className="p-4 border-t border-gray-200">
          <div className="flex items-center justify-center">
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <Bell size={16} className="text-primary-600" />
            </div>
            {!collapsed && (
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">Notifikasi</p>
                <p className="text-xs text-gray-500">5 pesan baru</p>
              </div>
            )}
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Sidebar;
