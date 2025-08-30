'use client';

import React, { useState } from 'react';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import Button from '../../../components/ui/Button';
import { Package, TrendingUp, TrendingDown, Calendar, Download, Filter, Search, Warehouse, AlertTriangle, CheckCircle, ArrowUp, ArrowDown } from 'lucide-react';

// Data dummy untuk laporan inventori
const dummyInventoryData = [
  {
    id: 'INV001',
    nama: 'Laptop Dell Latitude 5520',
    kategori: 'Elektronik',
    stok: 45,
    stokMin: 10,
    stokMax: 100,
    harga: 15000000,
    lokasi: 'Gudang Jakarta',
    supplier: 'PT Dell Indonesia',
    lastUpdate: '2024-01-15',
    status: 'Tersedia'
  },
  {
    id: 'INV002',
    nama: 'Printer HP LaserJet Pro',
    kategori: 'Elektronik',
    stok: 8,
    stokMin: 15,
    stokMax: 50,
    harga: 2500000,
    lokasi: 'Gudang Bandung',
    supplier: 'PT HP Indonesia',
    lastUpdate: '2024-01-16',
    status: 'Stok Menipis'
  },
  {
    id: 'INV003',
    nama: 'Kertas A4 80gsm',
    kategori: 'ATK',
    stok: 500,
    stokMin: 100,
    stokMax: 1000,
    harga: 50000,
    lokasi: 'Gudang Surabaya',
    supplier: 'PT Paper Indonesia',
    lastUpdate: '2024-01-17',
    status: 'Tersedia'
  },
  {
    id: 'INV004',
    nama: 'Mouse Wireless Logitech',
    kategori: 'Elektronik',
    stok: 0,
    stokMin: 20,
    stokMax: 80,
    harga: 150000,
    lokasi: 'Gudang Jakarta',
    supplier: 'PT Logitech Indonesia',
    lastUpdate: '2024-01-18',
    status: 'Habis'
  },
  {
    id: 'INV005',
    nama: 'Monitor LG 24"',
    kategori: 'Elektronik',
    stok: 25,
    stokMin: 5,
    stokMax: 30,
    harga: 3500000,
    lokasi: 'Gudang Semarang',
    supplier: 'PT LG Indonesia',
    lastUpdate: '2024-01-19',
    status: 'Tersedia'
  }
];

const dummyMovementData = [
  {
    id: 'MOV001',
    tanggal: '2024-01-15',
    barang: 'Laptop Dell Latitude 5520',
    tipe: 'Masuk',
    jumlah: 20,
    dari: 'Supplier',
    ke: 'Gudang Jakarta',
    keterangan: 'Pesanan rutin bulanan'
  },
  {
    id: 'MOV002',
    tanggal: '2024-01-16',
    barang: 'Printer HP LaserJet Pro',
    tipe: 'Keluar',
    jumlah: 5,
    dari: 'Gudang Bandung',
    ke: 'Pelanggan',
    keterangan: 'Pengiriman ke PT Maju Bersama'
  },
  {
    id: 'MOV003',
    tanggal: '2024-01-17',
    barang: 'Kertas A4 80gsm',
    tipe: 'Masuk',
    jumlah: 200,
    dari: 'Supplier',
    ke: 'Gudang Surabaya',
    keterangan: 'Restock kertas'
  },
  {
    id: 'MOV004',
    tanggal: '2024-01-18',
    barang: 'Mouse Wireless Logitech',
    tipe: 'Keluar',
    jumlah: 15,
    dari: 'Gudang Jakarta',
    ke: 'Pelanggan',
    keterangan: 'Pengiriman ke CV Sukses Mandiri'
  },
  {
    id: 'MOV005',
    tanggal: '2024-01-19',
    barang: 'Monitor LG 24"',
    tipe: 'Transfer',
    jumlah: 10,
    dari: 'Gudang Jakarta',
    ke: 'Gudang Semarang',
    keterangan: 'Transfer antar gudang'
  }
];

const LaporanInventoriPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('bulan');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [kategoriFilter, setKategoriFilter] = useState('Semua');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Tersedia':
        return 'bg-success-100 text-success-800';
      case 'Stok Menipis':
        return 'bg-warning-100 text-warning-800';
      case 'Habis':
        return 'bg-danger-100 text-danger-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Tersedia':
        return CheckCircle;
      case 'Stok Menipis':
        return AlertTriangle;
      case 'Habis':
        return AlertTriangle;
      default:
        return Package;
    }
  };

  const getMovementIcon = (tipe: string) => {
    switch (tipe) {
      case 'Masuk':
        return ArrowDown;
      case 'Keluar':
        return ArrowUp;
      case 'Transfer':
        return ArrowUp;
      default:
        return Package;
    }
  };

  const getMovementColor = (tipe: string) => {
    switch (tipe) {
      case 'Masuk':
        return 'text-success-600';
      case 'Keluar':
        return 'text-danger-600';
      case 'Transfer':
        return 'text-info-600';
      default:
        return 'text-gray-600';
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
    const totalItems = dummyInventoryData.length;
    const totalStok = dummyInventoryData.reduce((sum, item) => sum + item.stok, 0);
    const totalValue = dummyInventoryData.reduce((sum, item) => sum + (item.stok * item.harga), 0);
    const lowStock = dummyInventoryData.filter(item => item.stok <= item.stokMin).length;
    const outOfStock = dummyInventoryData.filter(item => item.stok === 0).length;

    return {
      totalItems,
      totalStok,
      totalValue,
      lowStock,
      outOfStock,
      averageStock: Math.round(totalStok / totalItems)
    };
  };

  const stats = calculateStats();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Laporan Inventori</h1>
            <p className="mt-1 text-sm text-gray-600">
              Analisis stok barang dan pergerakan inventori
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
                <p className="text-sm font-medium text-gray-600">Total Barang</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalItems}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <Package size={24} className="text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp size={16} className="text-success-600 mr-1" />
              <span className="text-sm font-medium text-success-600">+5.2%</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Stok</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalStok}</p>
              </div>
              <div className="p-3 rounded-lg bg-green-50">
                <Warehouse size={24} className="text-green-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <span className="text-sm font-medium text-green-600">{stats.averageStock}</span>
              <span className="text-sm text-gray-500 ml-1">rata-rata per item</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Nilai Inventori</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(stats.totalValue)}</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <TrendingUp size={24} className="text-purple-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <TrendingUp size={16} className="text-success-600 mr-1" />
              <span className="text-sm font-medium text-success-600">+12.8%</span>
              <span className="text-sm text-gray-500 ml-1">vs periode lalu</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Stok Menipis</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.lowStock}</p>
              </div>
              <div className="p-3 rounded-lg bg-warning-50">
                <AlertTriangle size={24} className="text-warning-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              <span className="text-sm font-medium text-warning-600">{stats.outOfStock}</span>
              <span className="text-sm text-gray-500 ml-1">barang habis</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <input
                type="text"
                placeholder="Cari barang..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <select
                value={kategoriFilter}
                onChange={(e) => setKategoriFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="Semua">Semua Kategori</option>
                <option value="Elektronik">Elektronik</option>
                <option value="ATK">ATK</option>
                <option value="Furniture">Furniture</option>
              </select>
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="Semua">Semua Status</option>
                <option value="Tersedia">Tersedia</option>
                <option value="Stok Menipis">Stok Menipis</option>
                <option value="Habis">Habis</option>
              </select>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600">
                Menampilkan {dummyInventoryData.length} barang
              </span>
            </div>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Data Stok Barang</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Barang
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Kategori
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stok
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Harga
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lokasi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Supplier
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Update Terakhir
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {dummyInventoryData.map((item) => {
                  const StatusIcon = getStatusIcon(item.status);
                  const stockPercentage = (item.stok / item.stokMax) * 100;
                  
                  return (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{item.nama}</div>
                          <div className="text-sm text-gray-500">ID: {item.id}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                          {item.kategori}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900">{item.stok} / {item.stokMax}</div>
                          <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                            <div 
                              className={`h-2 rounded-full ${
                                stockPercentage > 50 ? 'bg-success-500' :
                                stockPercentage > 20 ? 'bg-warning-500' : 'bg-danger-500'
                              }`}
                              style={{ width: `${stockPercentage}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <StatusIcon size={16} className="mr-2" />
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(item.harga)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.lokasi}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.supplier}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(item.lastUpdate).toLocaleDateString('id-ID')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Movement Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Pergerakan Inventori</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tanggal
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Barang
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipe
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Jumlah
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dari
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ke
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Keterangan
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {dummyMovementData.map((movement) => {
                  const MovementIcon = getMovementIcon(movement.tipe);
                  return (
                    <tr key={movement.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(movement.tanggal).toLocaleDateString('id-ID')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{movement.barang}</div>
                        <div className="text-sm text-gray-500">ID: {movement.id}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <MovementIcon size={16} className={`mr-2 ${getMovementColor(movement.tipe)}`} />
                          <span className={`text-sm font-medium ${getMovementColor(movement.tipe)}`}>
                            {movement.tipe}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {movement.jumlah}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {movement.dari}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {movement.ke}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {movement.keterangan}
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
                { label: 'Elektronik', value: 4, total: stats.totalItems, color: 'bg-blue-500' },
                { label: 'ATK', value: 1, total: stats.totalItems, color: 'bg-green-500' }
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
            <h3 className="text-lg font-medium text-gray-900 mb-4">Top Suppliers</h3>
            <div className="space-y-3">
              {[
                { name: 'PT Dell Indonesia', items: 1, value: 'Rp 675M' },
                { name: 'PT HP Indonesia', items: 1, value: 'Rp 20M' },
                { name: 'PT Paper Indonesia', items: 1, value: 'Rp 25M' },
                { name: 'PT Logitech Indonesia', items: 1, value: 'Rp 2.25M' }
              ].map((supplier, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{supplier.name}</div>
                    <div className="text-sm text-gray-500">{supplier.items} item</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{supplier.value}</div>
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

export default LaporanInventoriPage;
