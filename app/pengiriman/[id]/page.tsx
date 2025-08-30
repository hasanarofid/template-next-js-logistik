'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { 
  ArrowLeft,
  Edit,
  Printer,
  Share,
  Truck,
  User,
  MapPin,
  Package,
  Calendar,
  DollarSign,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  Download,
  Eye
} from 'lucide-react';

interface TrackingEvent {
  id: number;
  status: string;
  description: string;
  location: string;
  timestamp: string;
  completed: boolean;
}

interface PengirimanDetail {
  id: string;
  nomorResi: string;
  pelanggan: string;
  alamatPengirim: string;
  alamatTujuan: string;
  jenisBarang: string;
  berat: string;
  dimensi: string;
  deskripsi: string;
  tanggalKirim: string;
  estimasiSampai: string;
  ongkir: string;
  kurir: string;
  asuransi: boolean;
  nilaiBarang: string;
  catatan: string;
  status: 'pending' | 'pickup' | 'transit' | 'delivered' | 'cancelled';
  trackingEvents: TrackingEvent[];
}

// Mock data
const pengirimanDetail: PengirimanDetail = {
  id: 'PKT001',
  nomorResi: 'RESI-2024-001',
  pelanggan: 'PT Maju Jaya',
  alamatPengirim: 'Jl. Gatot Subroto No. 123, Jakarta Selatan',
  alamatTujuan: 'Jl. Sudirman No. 123, Jakarta Pusat',
  jenisBarang: 'Elektronik',
  berat: '25 kg',
  dimensi: '30x20x15 cm',
  deskripsi: 'Laptop dan aksesoris elektronik lainnya',
  tanggalKirim: '2024-01-15',
  estimasiSampai: '2024-01-17',
  ongkir: 'Rp 150.000',
  kurir: 'JNE Express',
  asuransi: true,
  nilaiBarang: 'Rp 5.000.000',
  catatan: 'Barang fragile, harap hati-hati',
  status: 'delivered',
  trackingEvents: [
    {
      id: 1,
      status: 'Pengiriman Dibuat',
      description: 'Pengiriman telah dibuat dan menunggu pickup',
      location: 'Jakarta Selatan',
      timestamp: '2024-01-15 08:30',
      completed: true
    },
    {
      id: 2,
      status: 'Sedang Pickup',
      description: 'Kurir sedang dalam perjalanan untuk pickup',
      location: 'Jakarta Selatan',
      timestamp: '2024-01-15 10:15',
      completed: true
    },
    {
      id: 3,
      status: 'Barang Diambil',
      description: 'Barang telah diambil oleh kurir',
      location: 'Jakarta Selatan',
      timestamp: '2024-01-15 11:45',
      completed: true
    },
    {
      id: 4,
      status: 'Dalam Transit',
      description: 'Barang sedang dalam perjalanan ke hub',
      location: 'Jakarta Pusat',
      timestamp: '2024-01-15 14:20',
      completed: true
    },
    {
      id: 5,
      status: 'Tiba di Hub',
      description: 'Barang telah tiba di hub pengiriman',
      location: 'Jakarta Pusat',
      timestamp: '2024-01-16 09:30',
      completed: true
    },
    {
      id: 6,
      status: 'Dalam Pengiriman',
      description: 'Barang sedang dikirim ke tujuan',
      location: 'Jakarta Pusat',
      timestamp: '2024-01-16 16:45',
      completed: true
    },
    {
      id: 7,
      status: 'Terkirim',
      description: 'Barang telah diterima oleh penerima',
      location: 'Jakarta Pusat',
      timestamp: '2024-01-17 10:30',
      completed: true
    }
  ]
};

const getStatusColor = (status: PengirimanDetail['status']) => {
  switch (status) {
    case 'delivered':
      return 'bg-success-100 text-success-800';
    case 'transit':
      return 'bg-info-100 text-info-800';
    case 'pickup':
      return 'bg-warning-100 text-warning-800';
    case 'pending':
      return 'bg-gray-100 text-gray-800';
    case 'cancelled':
      return 'bg-danger-100 text-danger-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: PengirimanDetail['status']) => {
  switch (status) {
    case 'delivered':
      return 'Terkirim';
    case 'transit':
      return 'Dalam Transit';
    case 'pickup':
      return 'Sedang Pickup';
    case 'pending':
      return 'Menunggu';
    case 'cancelled':
      return 'Dibatalkan';
    default:
      return 'Tidak Diketahui';
  }
};

export default function DetailPengirimanPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState<'detail' | 'tracking'>('detail');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/pengiriman/daftar" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Detail Pengiriman</h1>
              <p className="text-gray-600">Nomor Resi: {pengirimanDetail.nomorResi}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Printer size={16} />
              Cetak
            </button>
            <button className="btn-secondary flex items-center gap-2">
              <Share size={16} />
              Bagikan
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Edit size={16} />
              Edit
            </button>
          </div>
        </div>

        {/* Status Card */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Truck size={24} className="text-primary-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{pengirimanDetail.nomorResi}</h2>
                  <p className="text-gray-600">{pengirimanDetail.kurir}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`badge ${getStatusColor(pengirimanDetail.status)}`}>
                  {getStatusText(pengirimanDetail.status)}
                </span>
                <p className="text-sm text-gray-500 mt-1">Estimasi: {pengirimanDetail.estimasiSampai}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="card">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('detail')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'detail'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Detail Pengiriman
              </button>
              <button
                onClick={() => setActiveTab('tracking')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'tracking'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Tracking
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'detail' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Customer Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <User size={20} />
                      Informasi Pelanggan
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Nama Pelanggan</label>
                        <p className="text-gray-900">{pengirimanDetail.pelanggan}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Alamat Pengirim</label>
                        <p className="text-gray-900">{pengirimanDetail.alamatPengirim}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Alamat Tujuan</label>
                        <p className="text-gray-900">{pengirimanDetail.alamatTujuan}</p>
                      </div>
                    </div>
                  </div>

                  {/* Package Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Package size={20} />
                      Informasi Barang
                    </h3>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Jenis Barang</label>
                          <p className="text-gray-900">{pengirimanDetail.jenisBarang}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Berat</label>
                          <p className="text-gray-900">{pengirimanDetail.berat}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Dimensi</label>
                          <p className="text-gray-900">{pengirimanDetail.dimensi}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Nilai Barang</label>
                          <p className="text-gray-900">{pengirimanDetail.nilaiBarang}</p>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Deskripsi</label>
                        <p className="text-gray-900">{pengirimanDetail.deskripsi}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Shipping Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Truck size={20} />
                      Informasi Pengiriman
                    </h3>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Kurir</label>
                          <p className="text-gray-900">{pengirimanDetail.kurir}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Ongkir</label>
                          <p className="text-gray-900">{pengirimanDetail.ongkir}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Tanggal Kirim</label>
                          <p className="text-gray-900">{pengirimanDetail.tanggalKirim}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Estimasi Sampai</label>
                          <p className="text-gray-900">{pengirimanDetail.estimasiSampai}</p>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Asuransi</label>
                        <p className="text-gray-900">{pengirimanDetail.asuransi ? 'Ya' : 'Tidak'}</p>
                      </div>
                      {pengirimanDetail.catatan && (
                        <div>
                          <label className="text-sm font-medium text-gray-700">Catatan</label>
                          <p className="text-gray-900">{pengirimanDetail.catatan}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Aksi Cepat</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="btn-secondary flex items-center gap-2">
                        <Download size={16} />
                        Download Label
                      </button>
                      <button className="btn-secondary flex items-center gap-2">
                        <Eye size={16} />
                        Lihat Resi
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'tracking' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline Tracking</h3>
                
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                  
                  {/* Timeline Events */}
                  <div className="space-y-6">
                    {pengirimanDetail.trackingEvents.map((event, index) => (
                      <div key={event.id} className="relative flex items-start">
                        {/* Timeline Dot */}
                        <div className={`absolute left-4 w-4 h-4 rounded-full border-2 ${
                          event.completed 
                            ? 'bg-success-600 border-success-600' 
                            : 'bg-white border-gray-300'
                        }`}>
                          {event.completed && (
                            <CheckCircle size={12} className="text-white" />
                          )}
                        </div>
                        
                        {/* Event Content */}
                        <div className="ml-12 flex-1">
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium text-gray-900">{event.status}</h4>
                              <span className="text-sm text-gray-500">{event.timestamp}</span>
                            </div>
                            <p className="text-gray-600 mb-2">{event.description}</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <MapPin size={14} />
                              {event.location}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
