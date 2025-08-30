'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { 
  ArrowLeft,
  Save,
  Truck,
  User,
  MapPin,
  Package,
  Calendar,
  DollarSign,
  FileText,
  AlertCircle
} from 'lucide-react';

interface FormData {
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
}

export default function BuatPengirimanPage() {
  const [formData, setFormData] = useState<FormData>({
    nomorResi: '',
    pelanggan: '',
    alamatPengirim: '',
    alamatTujuan: '',
    jenisBarang: '',
    berat: '',
    dimensi: '',
    deskripsi: '',
    tanggalKirim: '',
    estimasiSampai: '',
    ongkir: '',
    kurir: '',
    asuransi: false,
    nilaiBarang: '',
    catatan: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<FormData> = {};

    if (step === 1) {
      if (!formData.pelanggan) newErrors.pelanggan = 'Pelanggan wajib diisi';
      if (!formData.alamatPengirim) newErrors.alamatPengirim = 'Alamat pengirim wajib diisi';
      if (!formData.alamatTujuan) newErrors.alamatTujuan = 'Alamat tujuan wajib diisi';
    }

    if (step === 2) {
      if (!formData.jenisBarang) newErrors.jenisBarang = 'Jenis barang wajib diisi';
      if (!formData.berat) newErrors.berat = 'Berat wajib diisi';
      if (!formData.deskripsi) newErrors.deskripsi = 'Deskripsi wajib diisi';
    }

    if (step === 3) {
      if (!formData.kurir) newErrors.kurir = 'Kurir wajib dipilih';
      if (!formData.ongkir) newErrors.ongkir = 'Ongkir wajib diisi';
      if (!formData.tanggalKirim) newErrors.tanggalKirim = 'Tanggal kirim wajib diisi';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    if (validateStep(currentStep)) {
      // Handle form submission
      console.log('Form submitted:', formData);
      alert('Pengiriman berhasil dibuat!');
    }
  };

  const steps = [
    { number: 1, title: 'Informasi Pelanggan', icon: User },
    { number: 2, title: 'Detail Barang', icon: Package },
    { number: 3, title: 'Pengaturan Pengiriman', icon: Truck }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Buat Pengiriman Baru</h1>
              <p className="text-gray-600">Isi formulir untuk membuat pengiriman baru</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="btn-secondary">Simpan Draft</button>
            <button 
              onClick={handleSubmit}
              className="btn-primary flex items-center gap-2"
            >
              <Save size={16} />
              Buat Pengiriman
            </button>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = currentStep === step.number;
                const isCompleted = currentStep > step.number;
                
                return (
                  <div key={step.number} className="flex items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                      isActive 
                        ? 'border-primary-600 bg-primary-600 text-white' 
                        : isCompleted 
                        ? 'border-success-600 bg-success-600 text-white'
                        : 'border-gray-300 bg-white text-gray-500'
                    }`}>
                      {isCompleted ? (
                        <span className="text-sm">✓</span>
                      ) : (
                        <Icon size={20} />
                      )}
                    </div>
                    <div className="ml-3">
                      <p className={`text-sm font-medium ${
                        isActive ? 'text-primary-600' : 'text-gray-500'
                      }`}>
                        {step.title}
                      </p>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`w-16 h-0.5 mx-4 ${
                        isCompleted ? 'bg-success-600' : 'bg-gray-300'
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="card">
          <div className="p-6">
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <User size={20} />
                  Informasi Pelanggan
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Pelanggan <span className="text-danger-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.pelanggan}
                      onChange={(e) => handleInputChange('pelanggan', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.pelanggan ? 'border-danger-300' : 'border-gray-300'
                      }`}
                      placeholder="Masukkan nama pelanggan"
                    />
                    {errors.pelanggan && (
                      <p className="mt-1 text-sm text-danger-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.pelanggan}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nomor Resi
                    </label>
                    <input
                      type="text"
                      value={formData.nomorResi}
                      onChange={(e) => handleInputChange('nomorResi', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Akan digenerate otomatis"
                      disabled
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Alamat Pengirim <span className="text-danger-500">*</span>
                    </label>
                    <textarea
                      value={formData.alamatPengirim}
                      onChange={(e) => handleInputChange('alamatPengirim', e.target.value)}
                      rows={3}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.alamatPengirim ? 'border-danger-300' : 'border-gray-300'
                      }`}
                      placeholder="Masukkan alamat pengirim lengkap"
                    />
                    {errors.alamatPengirim && (
                      <p className="mt-1 text-sm text-danger-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.alamatPengirim}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Alamat Tujuan <span className="text-danger-500">*</span>
                    </label>
                    <textarea
                      value={formData.alamatTujuan}
                      onChange={(e) => handleInputChange('alamatTujuan', e.target.value)}
                      rows={3}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.alamatTujuan ? 'border-danger-300' : 'border-gray-300'
                      }`}
                      placeholder="Masukkan alamat tujuan lengkap"
                    />
                    {errors.alamatTujuan && (
                      <p className="mt-1 text-sm text-danger-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.alamatTujuan}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Package size={20} />
                  Detail Barang
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Jenis Barang <span className="text-danger-500">*</span>
                    </label>
                    <select
                      value={formData.jenisBarang}
                      onChange={(e) => handleInputChange('jenisBarang', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.jenisBarang ? 'border-danger-300' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Pilih jenis barang</option>
                      <option value="elektronik">Elektronik</option>
                      <option value="pakaian">Pakaian</option>
                      <option value="makanan">Makanan</option>
                      <option value="dokumen">Dokumen</option>
                      <option value="kosmetik">Kosmetik</option>
                      <option value="lainnya">Lainnya</option>
                    </select>
                    {errors.jenisBarang && (
                      <p className="mt-1 text-sm text-danger-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.jenisBarang}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Berat (kg) <span className="text-danger-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.berat}
                      onChange={(e) => handleInputChange('berat', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.berat ? 'border-danger-300' : 'border-gray-300'
                      }`}
                      placeholder="0.0"
                      step="0.1"
                    />
                    {errors.berat && (
                      <p className="mt-1 text-sm text-danger-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.berat}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dimensi (cm)
                    </label>
                    <input
                      type="text"
                      value={formData.dimensi}
                      onChange={(e) => handleInputChange('dimensi', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="P x L x T (contoh: 30x20x10)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nilai Barang (Rp)
                    </label>
                    <input
                      type="number"
                      value={formData.nilaiBarang}
                      onChange={(e) => handleInputChange('nilaiBarang', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="0"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Deskripsi Barang <span className="text-danger-500">*</span>
                    </label>
                    <textarea
                      value={formData.deskripsi}
                      onChange={(e) => handleInputChange('deskripsi', e.target.value)}
                      rows={3}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.deskripsi ? 'border-danger-300' : 'border-gray-300'
                      }`}
                      placeholder="Jelaskan detail barang yang akan dikirim"
                    />
                    {errors.deskripsi && (
                      <p className="mt-1 text-sm text-danger-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.deskripsi}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={formData.asuransi}
                        onChange={(e) => handleInputChange('asuransi', e.target.checked)}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        Tambahkan asuransi pengiriman
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Truck size={20} />
                  Pengaturan Pengiriman
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pilih Kurir <span className="text-danger-500">*</span>
                    </label>
                    <select
                      value={formData.kurir}
                      onChange={(e) => handleInputChange('kurir', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.kurir ? 'border-danger-300' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Pilih kurir</option>
                      <option value="jne">JNE Express</option>
                      <option value="sicepat">SiCepat</option>
                      <option value="tiki">Tiki</option>
                      <option value="pos">POS Indonesia</option>
                      <option value="wahana">Wahana Express</option>
                    </select>
                    {errors.kurir && (
                      <p className="mt-1 text-sm text-danger-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.kurir}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ongkir (Rp) <span className="text-danger-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.ongkir}
                      onChange={(e) => handleInputChange('ongkir', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.ongkir ? 'border-danger-300' : 'border-gray-300'
                      }`}
                      placeholder="0"
                    />
                    {errors.ongkir && (
                      <p className="mt-1 text-sm text-danger-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.ongkir}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tanggal Kirim <span className="text-danger-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.tanggalKirim}
                      onChange={(e) => handleInputChange('tanggalKirim', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.tanggalKirim ? 'border-danger-300' : 'border-gray-300'
                      }`}
                    />
                    {errors.tanggalKirim && (
                      <p className="mt-1 text-sm text-danger-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.tanggalKirim}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Estimasi Sampai
                    </label>
                    <input
                      type="date"
                      value={formData.estimasiSampai}
                      onChange={(e) => handleInputChange('estimasiSampai', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Catatan Tambahan
                    </label>
                    <textarea
                      value={formData.catatan}
                      onChange={(e) => handleInputChange('catatan', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Catatan khusus untuk kurir atau penerima"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t border-gray-200">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Sebelumnya
              </button>
              
              <div className="flex gap-3">
                {currentStep < 3 ? (
                  <button onClick={nextStep} className="btn-primary">
                    Selanjutnya
                  </button>
                ) : (
                  <button onClick={handleSubmit} className="btn-primary flex items-center gap-2">
                    <Save size={16} />
                    Buat Pengiriman
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
