import React from 'react';
import { Truck, Package, Users, MapPin, Clock } from 'lucide-react';

interface Activity {
  id: number;
  type: 'delivery' | 'inventory' | 'customer' | 'location';
  title: string;
  description: string;
  time: string;
  status: 'completed' | 'pending' | 'in-progress';
}

const activities: Activity[] = [
  {
    id: 1,
    type: 'delivery',
    title: 'Pengiriman Selesai',
    description: 'Paket #12345 telah sampai di Jakarta',
    time: '2 menit lalu',
    status: 'completed'
  },
  {
    id: 2,
    type: 'inventory',
    title: 'Stok Masuk',
    description: '100 unit Produk A ditambahkan ke gudang',
    time: '1 jam lalu',
    status: 'completed'
  },
  {
    id: 3,
    type: 'customer',
    title: 'Pelanggan Baru',
    description: 'PT Maju Jaya mendaftar sebagai pelanggan',
    time: '3 jam lalu',
    status: 'pending'
  },
  {
    id: 4,
    type: 'delivery',
    title: 'Pengiriman dalam Proses',
    description: 'Paket #12346 sedang dalam perjalanan ke Surabaya',
    time: '5 jam lalu',
    status: 'in-progress'
  },
  {
    id: 5,
    type: 'location',
    title: 'Gudang Baru',
    description: 'Gudang Bandung telah aktif dan siap operasi',
    time: '1 hari lalu',
    status: 'completed'
  }
];

const getActivityIcon = (type: Activity['type']) => {
  switch (type) {
    case 'delivery':
      return Truck;
    case 'inventory':
      return Package;
    case 'customer':
      return Users;
    case 'location':
      return MapPin;
    default:
      return Clock;
  }
};

const getStatusColor = (status: Activity['status']) => {
  switch (status) {
    case 'completed':
      return 'bg-success-100 text-success-800';
    case 'pending':
      return 'bg-warning-100 text-warning-800';
    case 'in-progress':
      return 'bg-info-100 text-info-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const RecentActivity: React.FC = () => {
  return (
    <div className="card">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">Aktivitas Terbaru</h3>
        <p className="text-sm text-gray-500">Aktivitas terbaru dalam sistem logistik</p>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = getActivityIcon(activity.type);
            
            return (
              <div key={activity.id} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-primary-600" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-gray-900">{activity.title}</h4>
                    <span className={`badge ${getStatusColor(activity.status)}`}>
                      {activity.status === 'completed' && 'Selesai'}
                      {activity.status === 'pending' && 'Menunggu'}
                      {activity.status === 'in-progress' && 'Proses'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{activity.description}</p>
                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock size={12} />
                    {activity.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-100">
          <button className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors">
            Lihat Semua Aktivitas
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;
