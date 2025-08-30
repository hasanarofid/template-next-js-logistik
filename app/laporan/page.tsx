'use client';

import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/ui/Button';
import { FileText, TrendingUp, TrendingDown, Package, Truck, DollarSign, Calendar, Download } from 'lucide-react';
import Link from 'next/link';

const LaporanPage: React.FC = () => {
  const reportCards = [
    {
      title: 'Laporan Pengiriman',
      description: 'Analisis pengiriman, tracking, dan performa delivery',
      icon: Truck,
      href: '/laporan/pengiriman',
      stats: {
        total: 1247,
        change: '+12.5%',
        trend: 'up',
        period: 'Bulan ini'
      },
      color: 'bg-blue-50 border-blue-200'
    },
    {
      title: 'Laporan Inventori',
      description: 'Stok barang, pergerakan inventori, dan analisis gudang',
      icon: Package,
      href: '/laporan/inventori',
      stats: {
        total: 856,
        change: '+8.3%',
        trend: 'up',
        period: 'Bulan ini'
      },
      color: 'bg-green-50 border-green-200'
    },
    {
      title: 'Laporan Keuangan',
      description: 'Pendapatan, pengeluaran, dan analisis profitabilitas',
      icon: DollarSign,
      href: '/laporan/keuangan',
      stats: {
        total: 'Rp 2.4M',
        change: '+15.2%',
        trend: 'up',
        period: 'Bulan ini'
      },
      color: 'bg-purple-50 border-purple-200'
    }
  ];

  const quickStats = [
    {
      title: 'Total Pengiriman',
      value: '1,247',
      change: '+12.5%',
      trend: 'up',
      icon: Truck,
      color: 'text-blue-600'
    },
    {
      title: 'Stok Aktif',
      value: '856',
      change: '+8.3%',
      trend: 'up',
      icon: Package,
      color: 'text-green-600'
    },
    {
      title: 'Pendapatan',
      value: 'Rp 2.4M',
      change: '+15.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-purple-600'
    },
    {
      title: 'Efisiensi',
      value: '94.2%',
      change: '+2.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-orange-600'
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Laporan & Analitik</h1>
            <p className="mt-1 text-sm text-gray-600">
              Dashboard laporan komprehensif untuk monitoring performa bisnis
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <Button
              variant="secondary"
              icon={Calendar}
              size="md"
            >
              Periode: Bulan Ini
            </Button>
            <Button
              variant="primary"
              icon={Download}
              size="md"
            >
              Export Semua
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                    <Icon size={24} className={stat.color} />
                  </div>
                </div>
                <div className="flex items-center mt-4">
                  {stat.trend === 'up' ? (
                    <TrendingUp size={16} className="text-success-600 mr-1" />
                  ) : (
                    <TrendingDown size={16} className="text-danger-600 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    stat.trend === 'up' ? 'text-success-600' : 'text-danger-600'
                  }`}>
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">vs bulan lalu</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Report Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {reportCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div key={index} className={`bg-white rounded-lg shadow-sm border ${card.color} p-6`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-4">
                      <div className={`p-2 rounded-lg ${card.color} bg-opacity-50 mr-3`}>
                        <Icon size={24} className="text-gray-700" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{card.description}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-2xl font-bold text-gray-900">{card.stats.total}</p>
                        <div className="flex items-center">
                          {card.stats.trend === 'up' ? (
                            <TrendingUp size={14} className="text-success-600 mr-1" />
                          ) : (
                            <TrendingDown size={14} className="text-danger-600 mr-1" />
                          )}
                          <span className={`text-sm font-medium ${
                            card.stats.trend === 'up' ? 'text-success-600' : 'text-danger-600'
                          }`}>
                            {card.stats.change}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">{card.stats.period}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Link href={card.href} className="flex-1">
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full"
                    >
                      Lihat Laporan
                    </Button>
                  </Link>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={Download}
                  >
                    Export
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Aktivitas Terbaru</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[
                {
                  type: 'Pengiriman',
                  message: 'Pengiriman PKT001 telah selesai dan diterima pelanggan',
                  time: '2 jam yang lalu',
                  status: 'success'
                },
                {
                  type: 'Inventori',
                  message: 'Stok barang "Laptop Dell" telah diperbarui (+50 unit)',
                  time: '4 jam yang lalu',
                  status: 'info'
                },
                {
                  type: 'Keuangan',
                  message: 'Pembayaran invoice INV-2024-001 telah diterima',
                  time: '6 jam yang lalu',
                  status: 'success'
                },
                {
                  type: 'Pengiriman',
                  message: 'Pengiriman PKT002 mengalami keterlambatan',
                  time: '8 jam yang lalu',
                  status: 'warning'
                }
              ].map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'success' ? 'bg-success-500' :
                    activity.status === 'warning' ? 'bg-warning-500' :
                    activity.status === 'info' ? 'bg-info-500' : 'bg-gray-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.type}:</span> {activity.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default LaporanPage;
