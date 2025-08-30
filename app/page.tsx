'use client';

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatCard from '@/components/dashboard/StatCard';
import ChartCard from '@/components/dashboard/ChartCard';
import RecentActivity from '@/components/dashboard/RecentActivity';
import ChartArea from '@/components/dashboard/ChartArea';
import ChartBar from '@/components/dashboard/ChartBar';
import ChartDonut from '@/components/dashboard/ChartDonut';
import RevenueCard from '@/components/dashboard/RevenueCard';
import { 
  Truck, 
  Package, 
  Users, 
  DollarSign, 
  TrendingUp, 
  MapPin,
  BarChart3
} from 'lucide-react';

// Mock data untuk grafik berdasarkan template Vuexy
const pengirimanData = [65, 59, 80, 81, 56, 55];
const pendapatanData = [28, 48, 40, 19, 96, 27];
const weeklyData = [125, 142, 98, 156, 189, 134, 167];
const revenueData = [300, 350, 330, 380, 340, 400, 380];

const donutData = [
  { label: 'Jakarta', value: 45, color: '#8b5cf6' },
  { label: 'Surabaya', value: 30, color: '#3b82f6' },
  { label: 'Bandung', value: 15, color: '#10b981' },
  { label: 'Medan', value: 10, color: '#f59e0b' }
];

const topProducts = [
  { name: 'Produk A', sales: 1234, growth: 12.5 },
  { name: 'Produk B', sales: 987, growth: 8.2 },
  { name: 'Produk C', sales: 756, growth: -2.1 },
  { name: 'Produk D', sales: 654, growth: 15.7 },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Selamat datang di sistem manajemen logistik</p>
        </div>

        {/* Statistik Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Pengiriman"
            value="1,234"
            change={{ value: 12.5, type: 'increase' }}
            icon={Truck}
            color="primary"
            description="Bulan ini"
          />
          <StatCard
            title="Stok Tersedia"
            value="5,678"
            change={{ value: 8.2, type: 'increase' }}
            icon={Package}
            color="success"
            description="Unit barang"
          />
          <StatCard
            title="Pelanggan Aktif"
            value="456"
            change={{ value: 3.1, type: 'increase' }}
            icon={Users}
            color="info"
            description="Pelanggan terdaftar"
          />
          <StatCard
            title="Pendapatan"
            value="Rp 2.5M"
            change={{ value: 15.3, type: 'increase' }}
            icon={DollarSign}
            color="warning"
            description="Bulan ini"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Grafik Pengiriman */}
          <ChartCard
            title="Tren Pengiriman"
            subtitle="Data pengiriman 6 bulan terakhir"
            icon={TrendingUp}
          >
            <ChartArea 
              data={pengirimanData} 
              color="#8b5cf6" 
              height={250}
              className="mt-4"
            />
          </ChartCard>

          {/* Grafik Pendapatan */}
          <ChartCard
            title="Tren Pendapatan"
            subtitle="Data pendapatan 6 bulan terakhir"
            icon={DollarSign}
          >
            <ChartArea 
              data={pendapatanData} 
              color="#10b981" 
              height={250}
              className="mt-4"
            />
          </ChartCard>
        </div>

        {/* Additional Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Performance */}
          <ChartCard
            title="Performa Mingguan"
            subtitle="Data pengiriman 7 hari terakhir"
            icon={BarChart3}
          >
            <div className="mt-4">
              <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">1,011</div>
                  <div className="text-sm text-gray-600">Total Pengiriman</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">144</div>
                  <div className="text-sm text-gray-600">Rata-rata/Hari</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">189</div>
                  <div className="text-sm text-gray-600">Tertinggi (Jumat)</div>
                </div>
              </div>
              <ChartBar 
                data={weeklyData} 
                color="#3b82f6" 
                height={200}
                labels={['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']}
              />
            </div>
          </ChartCard>

          {/* Revenue Distribution */}
          <ChartCard
            title="Distribusi Pendapatan"
            subtitle="Berdasarkan lokasi pengiriman"
            icon={MapPin}
          >
            <ChartDonut 
              data={donutData} 
              size={200}
              className="mt-4"
            />
          </ChartCard>
        </div>

        {/* Revenue Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <RevenueCard
            title="Pendapatan Bulanan"
            amount="Rp 2.5M"
            change={15.3}
            changeType="increase"
            period="Bulan ini"
            data={[250, 280, 320, 290, 350, 380, 420]}
            color="#8b5cf6"
          />
          <RevenueCard
            title="Pengiriman Sukses"
            amount="1,234"
            change={12.5}
            changeType="increase"
            period="Bulan ini"
            data={[120, 135, 150, 140, 160, 175, 190]}
            color="#10b981"
          />
          <RevenueCard
            title="Pelanggan Aktif"
            amount="456"
            change={3.1}
            changeType="increase"
            period="Bulan ini"
            data={[420, 430, 440, 435, 445, 450, 456]}
            color="#3b82f6"
          />
          <RevenueCard
            title="Biaya Operasional"
            amount="Rp 850K"
            change={8.2}
            changeType="decrease"
            period="Bulan ini"
            data={[900, 880, 870, 860, 855, 850, 845]}
            color="#f59e0b"
          />
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Aktivitas Terbaru */}
          <div className="lg:col-span-2">
            <RecentActivity />
          </div>

          {/* Top Products */}
          <div className="card">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Produk Terlaris</h3>
              <p className="text-sm text-gray-500">Produk dengan penjualan tertinggi</p>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                        <span className="text-sm font-medium text-primary-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.sales} unit terjual</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <span className={`text-sm font-medium ${
                        product.growth >= 0 ? 'text-success-600' : 'text-danger-600'
                      }`}>
                        {product.growth >= 0 ? '+' : ''}{product.growth}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-100">
                <button className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors">
                  Lihat Semua Produk
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Aksi Cepat</h3>
            <p className="text-sm text-gray-500">Akses cepat ke fitur-fitur utama</p>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors group">
                <Truck size={24} className="text-primary-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-sm font-medium text-gray-900">Buat Pengiriman</p>
              </button>
              
              <button className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors group">
                <Package size={24} className="text-primary-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-sm font-medium text-gray-900">Kelola Stok</p>
              </button>
              
              <button className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors group">
                <Users size={24} className="text-primary-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-sm font-medium text-gray-900">Tambah Pelanggan</p>
              </button>
              
              <button className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors group">
                <MapPin size={24} className="text-primary-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-sm font-medium text-gray-900">Kelola Lokasi</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
