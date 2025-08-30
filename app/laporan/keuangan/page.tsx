'use client';

import React, { useState } from 'react';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import Button from '../../../components/ui/Button';
import { DollarSign, TrendingUp, TrendingDown, Calendar, Download, Filter, Search, CreditCard, Receipt, PiggyBank, BarChart3 } from 'lucide-react';

// Data dummy untuk laporan keuangan
const dummyFinancialData = [
  {
    id: 'FIN001',
    tanggal: '2024-01-15',
    tipe: 'Pendapatan',
    kategori: 'Pengiriman',
    deskripsi: 'Pengiriman PKT001 - PT Maju Bersama',
    jumlah: 150000,
    metode: 'Transfer Bank',
    status: 'Lunas',
    referensi: 'INV-2024-001'
  },
  {
    id: 'FIN002',
    tanggal: '2024-01-16',
    tipe: 'Pengeluaran',
    kategori: 'Operasional',
    deskripsi: 'Bahan bakar kendaraan',
    jumlah: 250000,
    metode: 'Cash',
    status: 'Dibayar',
    referensi: 'EXP-2024-001'
  },
  {
    id: 'FIN003',
    tanggal: '2024-01-17',
    tipe: 'Pendapatan',
    kategori: 'Pengiriman',
    deskripsi: 'Pengiriman PKT002 - CV Sukses Mandiri',
    jumlah: 300000,
    metode: 'Transfer Bank',
    status: 'Lunas',
    referensi: 'INV-2024-002'
  },
  {
    id: 'FIN004',
    tanggal: '2024-01-18',
    tipe: 'Pengeluaran',
    kategori: 'Gaji',
    deskripsi: 'Gaji driver bulan Januari',
    jumlah: 5000000,
    metode: 'Transfer Bank',
    status: 'Dibayar',
    referensi: 'EXP-2024-002'
  },
  {
    id: 'FIN005',
    tanggal: '2024-01-19',
    tipe: 'Pendapatan',
    kategori: 'Pengiriman',
    deskripsi: 'Pengiriman PKT003 - UD Makmur Jaya',
    jumlah: 120000,
    metode: 'Cash',
    status: 'Lunas',
    referensi: 'INV-2024-003'
  },
  {
    id: 'FIN006',
    tanggal: '2024-01-20',
    tipe: 'Pengeluaran',
    kategori: 'Maintenance',
    deskripsi: 'Servis kendaraan',
    jumlah: 750000,
    metode: 'Transfer Bank',
    status: 'Dibayar',
    referensi: 'EXP-2024-003'
  }
];

const dummyRevenueData = [
  { bulan: 'Jan', pendapatan: 2400000, pengeluaran: 1800000, profit: 600000 },
  { bulan: 'Feb', pendapatan: 2800000, pengeluaran: 2000000, profit: 800000 },
  { bulan: 'Mar', pendapatan: 3200000, pengeluaran: 2200000, profit: 1000000 },
  { bulan: 'Apr', pendapatan: 2600000, pengeluaran: 1900000, profit: 700000 },
  { bulan: 'Mei', pendapatan: 3000000, pengeluaran: 2100000, profit: 900000 },
  { bulan: 'Jun', pendapatan: 3500000, pengeluaran: 2400000, profit: 1100000 }
];

const LaporanKeuanganPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('bulan');
  const [tipeFilter, setTipeFilter] = useState('Semua');
  const [kategoriFilter, setKategoriFilter] = useState('Semua');

  const getTipeColor = (tipe: string) => {
    switch (tipe) {
      case 'Pendapatan':
        return 'bg-success-100 text-success-800';
      case 'Pengeluaran':
        return 'bg-danger-100 text-danger-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTipeIcon = (tipe: string) => {
    switch (tipe) {
      case 'Pendapatan':
        return TrendingUp;
      case 'Pengeluaran':
        return TrendingDown;
      default:
        return DollarSign;
    }
  };

  const getKategoriIcon = (kategori: string) => {
    switch (kategori) {
      case 'Pengiriman':
        return Receipt;
      case 'Operasional':
        return CreditCard;
      case 'Gaji':
        return PiggyBank;
      case 'Maintenance':
        return BarChart3;
      default:
        return DollarSign;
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
    const totalPendapatan = dummyFinancialData
      .filter(item => item.tipe === 'Pendapatan')
      .reduce((sum, item) => sum + item.jumlah, 0);
    
    const totalPengeluaran = dummyFinancialData
      .filter(item => item.tipe === 'Pengeluaran')
      .reduce((sum, item) => sum + item.jumlah, 0);
    
    const profit = totalPendapatan - totalPengeluaran;
    const profitMargin = totalPendapatan > 0 ? (profit / totalPendapatan) * 100 : 0;

    return {
      totalPendapatan,
      totalPengeluaran,
      profit,
      profitMargin: profitMargin.toFixed(1),
      totalTransaksi: dummyFinancialData.length
    };
  };

  const stats = calculateStats();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Laporan Keuangan</h1>
            <p className="mt-1 text-sm text-gray-600">
              Analisis pendapatan, pengeluaran, dan profitabilitas bisnis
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
                <p className="text-sm font-medium text-gray-600">Total Pendapatan</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(stats.totalPendapatan)}</p>
              </div>
              <div className="p-3 rounded-lg bg-success-50">
                <TrendingUp size={24} className="text-success-600" />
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
                <p className="text-sm font-medium text-gray-600">Total Pengeluaran</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(stats.totalPengeluaran)}</p>
              </div>
              <div className="p-3 rounded-lg bg-danger-50">
                <TrendingDown size={24} className="text-danger-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingDown size={16} className="text-danger-600 mr-1" />
              <span className="text-sm font-medium text-danger-600">+8.7%</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Profit</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(stats.profit)}</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <DollarSign size={24} className="text-purple-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <span className="text-sm font-medium text-purple-600">{stats.profitMargin}%</span>
              <span className="text-sm text-gray-500 ml-1">profit margin</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Transaksi</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalTransaksi}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <CreditCard size={24} className="text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp size={16} className="text-success-600 mr-1" />
              <span className="text-sm font-medium text-success-600">+12.3%</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Tren Pendapatan 6 Bulan Terakhir</h3>
          <div className="grid grid-cols-6 gap-4">
            {dummyRevenueData.map((data, index) => (
              <div key={index} className="text-center">
                <div className="text-sm font-medium text-gray-600 mb-2">{data.bulan}</div>
                <div className="space-y-1">
                  <div className="text-xs text-success-600">
                    +{formatCurrency(data.pendapatan)}
                  </div>
                  <div className="text-xs text-danger-600">
                    -{formatCurrency(data.pengeluaran)}
                  </div>
                  <div className="text-xs font-medium text-gray-900">
                    {formatCurrency(data.profit)}
                  </div>
                </div>
                <div className="mt-2 h-20 bg-gray-100 rounded relative">
                  <div 
                    className="absolute bottom-0 left-0 right-0 bg-success-500 rounded-b"
                    style={{ height: `${(data.pendapatan / 4000000) * 100}%` }}
                  />
                  <div 
                    className="absolute bottom-0 left-0 right-0 bg-danger-500 rounded-b"
                    style={{ height: `${(data.pengeluaran / 4000000) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <input
                type="text"
                placeholder="Cari transaksi..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <select
                value={tipeFilter}
                onChange={(e) => setTipeFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="Semua">Semua Tipe</option>
                <option value="Pendapatan">Pendapatan</option>
                <option value="Pengeluaran">Pengeluaran</option>
              </select>
            </div>
            <div>
              <select
                value={kategoriFilter}
                onChange={(e) => setKategoriFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="Semua">Semua Kategori</option>
                <option value="Pengiriman">Pengiriman</option>
                <option value="Operasional">Operasional</option>
                <option value="Gaji">Gaji</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600">
                Menampilkan {dummyFinancialData.length} transaksi
              </span>
            </div>
          </div>
        </div>

        {/* Financial Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tanggal
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipe
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Kategori
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Deskripsi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Jumlah
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Metode
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Referensi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {dummyFinancialData.map((transaction) => {
                  const TipeIcon = getTipeIcon(transaction.tipe);
                  const KategoriIcon = getKategoriIcon(transaction.kategori);
                  
                  return (
                    <tr key={transaction.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(transaction.tanggal).toLocaleDateString('id-ID')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <TipeIcon size={16} className="mr-2" />
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTipeColor(transaction.tipe)}`}>
                            {transaction.tipe}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <KategoriIcon size={16} className="mr-2 text-gray-400" />
                          <span className="text-sm text-gray-900">{transaction.kategori}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{transaction.deskripsi}</div>
                        <div className="text-sm text-gray-500">ID: {transaction.id}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-sm font-medium ${
                          transaction.tipe === 'Pendapatan' ? 'text-success-600' : 'text-danger-600'
                        }`}>
                          {transaction.tipe === 'Pendapatan' ? '+' : '-'}{formatCurrency(transaction.jumlah)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {transaction.metode}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          transaction.status === 'Lunas' || transaction.status === 'Dibayar'
                            ? 'bg-success-100 text-success-800'
                            : 'bg-warning-100 text-warning-800'
                        }`}>
                          {transaction.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {transaction.referensi}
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
            <h3 className="text-lg font-medium text-gray-900 mb-4">Ringkasan Kategori</h3>
            <div className="space-y-3">
              {[
                { label: 'Pengiriman', value: 3, total: stats.totalTransaksi, color: 'bg-success-500' },
                { label: 'Operasional', value: 1, total: stats.totalTransaksi, color: 'bg-danger-500' },
                { label: 'Gaji', value: 1, total: stats.totalTransaksi, color: 'bg-warning-500' },
                { label: 'Maintenance', value: 1, total: stats.totalTransaksi, color: 'bg-info-500' }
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
            <h3 className="text-lg font-medium text-gray-900 mb-4">Metode Pembayaran</h3>
            <div className="space-y-3">
              {[
                { method: 'Transfer Bank', count: 4, percentage: '66.7%' },
                { method: 'Cash', count: 2, percentage: '33.3%' }
              ].map((payment, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{payment.method}</div>
                    <div className="text-sm text-gray-500">{payment.count} transaksi</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{payment.percentage}</div>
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

export default LaporanKeuanganPage;
