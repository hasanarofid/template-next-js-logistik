'use client';

import React, { useState } from 'react';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import Button from '../../../components/ui/Button';
import { Truck, TrendingUp, TrendingDown, Calendar, Download, Filter, Search, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';

// Data dummy untuk laporan pengiriman
const dummyShipmentData = [
  {
    id: 'PKT001',
    tanggal: '2024-01-15',
    pelanggan: 'PT Maju Bersama',
    asal: 'Jakarta',
    tujuan: 'Bandung',
    status: 'Selesai',
    berat: '25 kg',
    biaya: 150000,
    estimasi: '2 hari',
    aktual: '1.5 hari',
    driver: 'Ahmad Supriadi',
    catatan: 'Pengiriman tepat waktu'
  },
  {
    id: 'PKT002',
    tanggal: '2024-01-16',
    pelanggan: 'CV Sukses Mandiri',
    asal: 'Bandung',
    tujuan: 'Surabaya',
    status: 'Dalam Perjalanan',
    berat: '50 kg',
    biaya: 300000,
    estimasi: '3 hari',
    aktual: '2 hari',
    driver: 'Budi Santoso',
    catatan: 'Sedang dalam transit'
  },
  {
    id: 'PKT003',
    tanggal: '2024-01-17',
    pelanggan: 'UD Makmur Jaya',
    asal: 'Surabaya',
    tujuan: 'Semarang',
    status: 'Keterlambatan',
    berat: '15 kg',
    biaya: 120000,
    estimasi: '1 hari',
    aktual: '2 hari',
    driver: 'Dewi Sartika',
    catatan: 'Kemacetan di tol'
  },
  {
    id: 'PKT004',
    tanggal: '2024-01-18',
    pelanggan: 'PT Global Logistics',
    asal: 'Semarang',
    tujuan: 'Jakarta',
    status: 'Selesai',
    berat: '75 kg',
    biaya: 450000,
    estimasi: '2 hari',
    aktual: '2 hari',
    driver: 'Rudi Hartono',
    catatan: 'Pengiriman sesuai estimasi'
  },
  {
    id: 'PKT005',
    tanggal: '2024-01-19',
    pelanggan: 'CV Prima Cargo',
    asal: 'Jakarta',
    tujuan: 'Makassar',
    status: 'Dalam Perjalanan',
    berat: '100 kg',
    biaya: 800000,
    estimasi: '5 hari',
    aktual: '3 hari',
    driver: 'Andi Rahman',
    catatan: 'Menggunakan kapal laut'
  }
];

const LaporanPengirimanPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('bulan');
  const [statusFilter, setStatusFilter] = useState('Semua');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Selesai':
        return 'bg-success-100 text-success-800';
      case 'Dalam Perjalanan':
        return 'bg-info-100 text-info-800';
      case 'Keterlambatan':
        return 'bg-warning-100 text-warning-800';
      case 'Batal':
        return 'bg-danger-100 text-danger-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Selesai':
        return CheckCircle;
      case 'Dalam Perjalanan':
        return Truck;
      case 'Keterlambatan':
        return AlertCircle;
      case 'Batal':
        return AlertCircle;
      default:
        return Clock;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const calculateStats = () => {
    const total = dummyShipmentData.length;
    const selesai = dummyShipmentData.filter(item => item.status === 'Selesai').length;
    const dalamPerjalanan = dummyShipmentData.filter(item => item.status === 'Dalam Perjalanan').length;
    const keterlambatan = dummyShipmentData.filter(item => item.status === 'Keterlambatan').length;
    const totalBiaya = dummyShipmentData.reduce((sum, item) => sum + item.biaya, 0);
    const rataRataWaktu = dummyShipmentData.reduce((sum, item) => {
      const estimasi = parseFloat(item.estimasi);
      const aktual = parseFloat(item.aktual);
      return sum + (aktual - estimasi);
    }, 0) / total;

    return {
      total,
      selesai,
      dalamPerjalanan,
      keterlambatan,
      totalBiaya,
      rataRataWaktu: rataRataWaktu.toFixed(1),
      persentaseSelesai: ((selesai / total) * 100).toFixed(1)
    };
  };

  const stats = calculateStats();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Laporan Pengiriman</h1>
            <p className="mt-1 text-sm text-gray-600">
              Analisis performa pengiriman dan tracking delivery
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="minggu">Minggu Ini</option>
              <option value="bulan">Bulan Ini</option>
              <option value="kuartal">Kuartal Ini</option>
              <option value="tahun">Tahun Ini</option>
            </select>
            <Button
              variant="primary"
              icon={Download}
              size="md"
            >
              Export PDF
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Pengiriman</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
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
                <p className="text-sm font-medium text-gray-600">Selesai</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.selesai}</p>
              </div>
              <div className="p-3 rounded-lg bg-success-50">
                <CheckCircle size={24} className="text-success-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <span className="text-sm font-medium text-success-600">{stats.persentaseSelesai}%</span>
              <span className="text-sm text-gray-500 ml-1">success rate</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Pendapatan</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(stats.totalBiaya)}</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <TrendingUp size={24} className="text-purple-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp size={16} className="text-success-600 mr-1" />
              <span className="text-sm font-medium text-success-600">+8.3%</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rata-rata Waktu</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.rataRataWaktu} hari</p>
              </div>
              <div className="p-3 rounded-lg bg-orange-50">
                <Clock size={24} className="text-orange-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <span className="text-sm font-medium text-orange-600">-0.5 hari</span>
              <span className="text-sm text-gray-500 ml-1">vs estimasi</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <input
                type="text"
                placeholder="Cari pengiriman..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="Semua">Semua Status</option>
                <option value="Selesai">Selesai</option>
                <option value="Dalam Perjalanan">Dalam Perjalanan</option>
                <option value="Keterlambatan">Keterlambatan</option>
                <option value="Batal">Batal</option>
              </select>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600">
                Menampilkan {dummyShipmentData.length} pengiriman
              </span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID Pengiriman
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tanggal
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pelanggan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rute
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Berat & Biaya
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Waktu
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Driver
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {dummyShipmentData.map((shipment) => {
                  const StatusIcon = getStatusIcon(shipment.status);
                  return (
                    <tr key={shipment.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{shipment.id}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {new Date(shipment.tanggal).toLocaleDateString('id-ID')}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{shipment.pelanggan}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <MapPin size={14} className="text-gray-400 mr-1" />
                          <div>
                            <div className="text-sm text-gray-900">{shipment.asal} → {shipment.tujuan}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <StatusIcon size={16} className="mr-2" />
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(shipment.status)}`}>
                            {shipment.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900">{shipment.berat}</div>
                          <div className="text-sm text-gray-500">{formatCurrency(shipment.biaya)}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900">Est: {shipment.estimasi}</div>
                          <div className="text-sm text-gray-500">Akt: {shipment.aktual}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {shipment.driver}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Ringkasan Status</h3>
            <div className="space-y-3">
              {[
                { label: 'Selesai', value: stats.selesai, total: stats.total, color: 'bg-success-500' },
                { label: 'Dalam Perjalanan', value: stats.dalamPerjalanan, total: stats.total, color: 'bg-info-500' },
                { label: 'Keterlambatan', value: stats.keterlambatan, total: stats.total, color: 'bg-warning-500' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${item.color}`}
                        style={{ width: `${(item.value / item.total) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Performa Driver</h3>
            <div className="space-y-3">
              {[
                { name: 'Ahmad Supriadi', deliveries: 45, rating: 4.8 },
                { name: 'Budi Santoso', deliveries: 38, rating: 4.6 },
                { name: 'Dewi Sartika', deliveries: 42, rating: 4.7 },
                { name: 'Rudi Hartono', deliveries: 35, rating: 4.5 }
              ].map((driver, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{driver.name}</div>
                    <div className="text-sm text-gray-500">{driver.deliveries} pengiriman</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{driver.rating}/5.0</div>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full mr-1 ${
                            i < Math.floor(driver.rating) ? 'bg-yellow-400' : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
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

export default LaporanPengirimanPage;
