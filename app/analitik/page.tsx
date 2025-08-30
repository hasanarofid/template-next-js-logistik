'use client';

import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/ui/Button';
import { BarChart3, TrendingUp, TrendingDown, Calendar, Download, MapPin, Clock, Package, Truck, Users, DollarSign, Target, Activity } from 'lucide-react';

// Data dummy untuk analitik
const dummyAnalyticsData = {
  shipmentTrend: [
    { bulan: 'Jan', pengiriman: 145, selesai: 138, keterlambatan: 7 },
    { bulan: 'Feb', pengiriman: 167, selesai: 159, keterlambatan: 8 },
    { bulan: 'Mar', pengiriman: 189, selesai: 182, keterlambatan: 7 },
    { bulan: 'Apr', pengiriman: 156, selesai: 148, keterlambatan: 8 },
    { bulan: 'Mei', pengiriman: 178, selesai: 172, keterlambatan: 6 },
    { bulan: 'Jun', pengiriman: 201, selesai: 195, keterlambatan: 6 }
  ],
  
  cityPerformance: [
    { kota: 'Jakarta', pengiriman: 45, rataRataWaktu: 1.2, rating: 4.8 },
    { kota: 'Bandung', pengiriman: 38, rataRataWaktu: 1.5, rating: 4.6 },
    { kota: 'Surabaya', pengiriman: 42, rataRataWaktu: 1.8, rating: 4.7 },
    { kota: 'Semarang', pengiriman: 35, rataRataWaktu: 1.3, rating: 4.5 },
    { kota: 'Solo', pengiriman: 28, rataRataWaktu: 1.1, rating: 4.9 },
    { kota: 'Makassar', pengiriman: 32, rataRataWaktu: 2.1, rating: 4.4 }
  ],
  
  itemCategories: [
    { kategori: 'Elektronik', persentase: 35, total: 245 },
    { kategori: 'Pakaian', persentase: 28, total: 196 },
    { kategori: 'Makanan', persentase: 22, total: 154 },
    { kategori: 'Dokumen', persentase: 15, total: 105 }
  ],
  
  driverPerformance: [
    { nama: 'Ahmad Supriadi', pengiriman: 45, rating: 4.8, efisiensi: 94 },
    { nama: 'Budi Santoso', pengiriman: 38, rating: 4.6, efisiensi: 91 },
    { nama: 'Dewi Sartika', pengiriman: 42, rating: 4.7, efisiensi: 93 },
    { nama: 'Rudi Hartono', pengiriman: 35, rating: 4.5, efisiensi: 89 },
    { nama: 'Andi Rahman', pengiriman: 32, rating: 4.4, efisiensi: 87 }
  ],
  
  revenueData: [
    { bulan: 'Jan', pendapatan: 2400000, target: 2500000 },
    { bulan: 'Feb', pendapatan: 2800000, target: 2700000 },
    { bulan: 'Mar', pendapatan: 3200000, target: 2900000 },
    { bulan: 'Apr', pendapatan: 2600000, target: 2800000 },
    { bulan: 'Mei', pendapatan: 3000000, target: 3000000 },
    { bulan: 'Jun', pendapatan: 3500000, target: 3200000 }
  ]
};

const AnalitikPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('6bulan');
  const [selectedMetric, setSelectedMetric] = useState('pengiriman');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const calculateKPIs = () => {
    const totalShipments = dummyAnalyticsData.shipmentTrend.reduce((sum, item) => sum + item.pengiriman, 0);
    const totalCompleted = dummyAnalyticsData.shipmentTrend.reduce((sum, item) => sum + item.selesai, 0);
    const totalRevenue = dummyAnalyticsData.revenueData.reduce((sum, item) => sum + item.pendapatan, 0);
    const avgRating = dummyAnalyticsData.cityPerformance.reduce((sum, item) => sum + item.rating, 0) / dummyAnalyticsData.cityPerformance.length;
    
    return {
      totalShipments,
      successRate: ((totalCompleted / totalShipments) * 100).toFixed(1),
      totalRevenue,
      avgRating: avgRating.toFixed(1),
      avgDeliveryTime: '1.5 hari',
      customerSatisfaction: '94.2%'
    };
  };

  const kpis = calculateKPIs();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Analitik & Insights</h1>
            <p className="mt-1 text-sm text-gray-600">
              Dashboard analitik untuk monitoring performa dan pengambilan keputusan
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="1bulan">1 Bulan</option>
              <option value="3bulan">3 Bulan</option>
              <option value="6bulan">6 Bulan</option>
              <option value="1tahun">1 Tahun</option>
            </select>
            <Button
              variant="primary"
              icon={Download}
              size="md"
            >
              Export Report
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Pengiriman</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{kpis.totalShipments}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <Truck size={24} className="text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp size={16} className="text-success-600 mr-1" />
              <span className="text-sm font-medium text-success-600">+12.5%</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{kpis.successRate}%</p>
              </div>
              <div className="p-3 rounded-lg bg-success-50">
                <Target size={24} className="text-success-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp size={16} className="text-success-600 mr-1" />
              <span className="text-sm font-medium text-success-600">+2.1%</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Pendapatan</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(kpis.totalRevenue)}</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <DollarSign size={24} className="text-purple-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp size={16} className="text-success-600 mr-1" />
              <span className="text-sm font-medium text-success-600">+15.2%</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rata-rata Rating</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{kpis.avgRating}/5.0</p>
              </div>
              <div className="p-3 rounded-lg bg-yellow-50">
                <Activity size={24} className="text-yellow-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp size={16} className="text-success-600 mr-1" />
              <span className="text-sm font-medium text-success-600">+0.3</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rata-rata Waktu</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{kpis.avgDeliveryTime}</p>
              </div>
              <div className="p-3 rounded-lg bg-orange-50">
                <Clock size={24} className="text-orange-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingDown size={16} className="text-success-600 mr-1" />
              <span className="text-sm font-medium text-success-600">-0.2 hari</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Kepuasan Pelanggan</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{kpis.customerSatisfaction}</p>
              </div>
              <div className="p-3 rounded-lg bg-green-50">
                <Users size={24} className="text-green-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp size={16} className="text-success-600 mr-1" />
              <span className="text-sm font-medium text-success-600">+1.8%</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trend Pengiriman */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium text-gray-900">Tren Pengiriman</h3>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="pengiriman">Total Pengiriman</option>
                <option value="selesai">Selesai</option>
                <option value="keterlambatan">Keterlambatan</option>
              </select>
            </div>
            <div className="space-y-4">
              {dummyAnalyticsData.shipmentTrend.map((data, index) => {
                const maxValue = Math.max(...dummyAnalyticsData.shipmentTrend.map(d => d.pengiriman));
                const percentage = (data.pengiriman / maxValue) * 100;
                
                return (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-12 text-sm font-medium text-gray-600">{data.bulan}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-900">{data.pengiriman} pengiriman</span>
                        <span className="text-sm text-gray-500">{percentage.toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Performa Kota */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-6">Performa per Kota</h3>
            <div className="space-y-4">
              {dummyAnalyticsData.cityPerformance.map((city, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <MapPin size={16} className="text-gray-400" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{city.kota}</div>
                      <div className="text-xs text-gray-500">{city.pengiriman} pengiriman</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{city.rataRataWaktu} hari</div>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full mr-1 ${
                            i < Math.floor(city.rating) ? 'bg-yellow-400' : 'bg-gray-200'
                          }`}
                        />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">{city.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Tren Pendapatan vs Target</h3>
          <div className="grid grid-cols-6 gap-4">
            {dummyAnalyticsData.revenueData.map((data, index) => {
              const maxRevenue = Math.max(...dummyAnalyticsData.revenueData.map(d => d.pendapatan));
              const revenuePercentage = (data.pendapatan / maxRevenue) * 100;
              const targetPercentage = (data.target / maxRevenue) * 100;
              
              return (
                <div key={index} className="text-center">
                  <div className="text-sm font-medium text-gray-600 mb-2">{data.bulan}</div>
                  <div className="space-y-1 mb-2">
                    <div className={`text-xs font-medium ${
                      data.pendapatan >= data.target ? 'text-success-600' : 'text-warning-600'
                    }`}>
                      {formatCurrency(data.pendapatan)}
                    </div>
                    <div className="text-xs text-gray-500">
                      Target: {formatCurrency(data.target)}
                    </div>
                  </div>
                  <div className="relative h-20 bg-gray-100 rounded mb-2">
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-b"
                      style={{ height: `${revenuePercentage}%` }}
                    />
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-gray-400 rounded-b opacity-50"
                      style={{ height: `${targetPercentage}%` }}
                    />
                  </div>
                  {data.pendapatan >= data.target ? (
                    <TrendingUp size={12} className="mx-auto text-success-600" />
                  ) : (
                    <TrendingDown size={12} className="mx-auto text-warning-600" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Kategori Barang */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-6">Distribusi Kategori Barang</h3>
            <div className="space-y-4">
              {dummyAnalyticsData.itemCategories.map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Package size={16} className="text-gray-400" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{category.kategori}</div>
                      <div className="text-xs text-gray-500">{category.total} item</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: `${category.persentase}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900">{category.persentase}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performa Driver */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-6">Top Performa Driver</h3>
            <div className="space-y-4">
              {dummyAnalyticsData.driverPerformance.map((driver, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary-600">{driver.nama.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{driver.nama}</div>
                      <div className="text-xs text-gray-500">{driver.pengiriman} pengiriman</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{driver.efisiensi}%</div>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full mr-1 ${
                            i < Math.floor(driver.rating) ? 'bg-yellow-400' : 'bg-gray-200'
                          }`}
                        />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">{driver.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Insights & Rekomendasi</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-success-50 rounded-lg border border-success-200">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp size={16} className="text-success-600" />
                <span className="text-sm font-medium text-success-800">Performa Positif</span>
              </div>
              <p className="text-sm text-success-700">
                Success rate pengiriman meningkat 2.1% dibanding periode sebelumnya. 
                Target 95% sudah tercapai dengan baik.
              </p>
            </div>

            <div className="p-4 bg-warning-50 rounded-lg border border-warning-200">
              <div className="flex items-center space-x-2 mb-2">
                <Clock size={16} className="text-warning-600" />
                <span className="text-sm font-medium text-warning-800">Perlu Perhatian</span>
              </div>
              <p className="text-sm text-warning-700">
                Pengiriman ke Makassar memiliki rata-rata waktu terlama (2.1 hari). 
                Pertimbangkan untuk menambah armada atau rute alternatif.
              </p>
            </div>

            <div className="p-4 bg-info-50 rounded-lg border border-info-200">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign size={16} className="text-info-600" />
                <span className="text-sm font-medium text-info-800">Peluang Bisnis</span>
              </div>
              <p className="text-sm text-info-700">
                Pendapatan Juni melebihi target 9.4%. Kategori elektronik mendominasi 
                dengan 35% dari total pengiriman.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AnalitikPage;
