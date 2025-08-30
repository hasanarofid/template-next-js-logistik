# LogistikPro - Template Admin Dashboard

Template admin dashboard modern untuk sistem manajemen logistik yang dibangun dengan Next.js 14, TypeScript, dan Tailwind CSS.

## 🎨 Fitur Desain

- **Warna Tema**: Menggunakan warna ungu/periwinkle yang elegan dan profesional
- **Responsive Design**: Fully responsive untuk desktop, tablet, dan mobile
- **Modern UI/UX**: Desain clean dan modern dengan animasi smooth
- **Dark Mode Ready**: Struktur siap untuk implementasi dark mode
- **Accessibility**: Mengikuti standar aksesibilitas web

## 🚀 Teknologi

- **Framework**: Next.js 14 dengan App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts (siap diintegrasikan)
- **Font**: Inter (Google Fonts)

## 📁 Struktur Proyek

```
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Dashboard page
├── components/
│   ├── ui/                  # UI components
│   │   └── Logo.tsx         # Logo component
│   ├── layout/              # Layout components
│   │   ├── DashboardLayout.tsx
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   └── dashboard/           # Dashboard components
│       ├── StatCard.tsx
│       ├── ChartCard.tsx
│       └── RecentActivity.tsx
├── public/                  # Static assets
└── package.json
```

## 🎯 Fitur Dashboard

### Komponen Utama
- **Sidebar Navigation**: Menu navigasi dengan submenu
- **Header**: Search bar, notifications, user profile
- **Stat Cards**: Kartu statistik dengan trend indicators
- **Chart Cards**: Area untuk grafik dan visualisasi data
- **Recent Activity**: Timeline aktivitas terbaru
- **Quick Actions**: Tombol akses cepat ke fitur utama

### Menu Navigasi
- Dashboard
- Pengiriman (Daftar, Buat, Tracking)
- Inventori (Stok, Masuk, Keluar)
- Pelanggan
- Lokasi
- Laporan (Pengiriman, Inventori, Keuangan)
- Analitik
- Kalender
- Pengaturan

## 🛠️ Instalasi

1. **Clone repository**
```bash
git clone <repository-url>
cd logistik-admin-template
```

2. **Install dependencies**
```bash
npm install
# atau
yarn install
```

3. **Run development server**
```bash
npm run dev
# atau
yarn dev
```

4. **Open browser**
```
http://localhost:3000
```

## 🎨 Customization

### Warna Tema
Warna tema dapat disesuaikan di `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#f5f3ff',
    100: '#ede9fe',
    // ... dan seterusnya
  }
}
```

### Komponen
Semua komponen dapat dimodifikasi sesuai kebutuhan:
- `components/ui/Logo.tsx` - Logo dan branding
- `components/layout/Sidebar.tsx` - Menu navigasi
- `components/dashboard/StatCard.tsx` - Kartu statistik

## 📱 Responsive Design

Template ini fully responsive dengan breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📊 Integrasi Chart

Untuk menambahkan grafik, install dan gunakan Recharts:

```bash
npm install recharts
```

Contoh penggunaan di `ChartCard`:

```tsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

// Di dalam ChartCard component
<LineChart width={500} height={300} data={data}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Line type="monotone" dataKey="value" stroke="#8b5cf6" />
</LineChart>
```

## 🎯 Roadmap

- [ ] Implementasi dark mode
- [ ] Integrasi dengan backend API
- [ ] Sistem autentikasi
- [ ] Real-time notifications
- [ ] Advanced charts dan analytics
- [ ] Export data ke PDF/Excel
- [ ] Multi-language support

## 📄 License

MIT License - bebas digunakan untuk proyek komersial maupun personal.

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan buat pull request atau buka issue untuk saran dan perbaikan.

---

**Dibuat dengan ❤️ untuk komunitas developer Indonesia**
# template-next-js-logistik
