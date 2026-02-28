# SmartCRM Pro

POS + CRM + AI Sales Intelligence

## Struktur Folder

```
smartcrm-pro/
├── index.html          # Main HTML file
├── script.js           # Router dan main logic
├── pages/              # Komponen halaman (scalable)
│   ├── dashboard.js    # Halaman Dashboard
│   ├── sales.js        # Halaman Sales/POS
│   ├── customers.js    # Halaman Customers
│   ├── location.js     # Halaman Location
│   ├── analytics.js    # Halaman Analytics
│   ├── messages.js     # Halaman Messages
│   └── more.js         # Halaman More
└── README.md           # Dokumentasi
```

## Cara Develop

### 1. Menambah/Edit Konten Halaman

Setiap halaman punya file terpisah di folder `pages/`. Edit file yang sesuai:

**Contoh: Edit Dashboard (`pages/dashboard.js`)**
```javascript
const DashboardPage = {
    render: () => {
        return `
            <div class="w-full space-y-6">
                <h2 class="text-3xl font-bold text-gray-800">Dashboard</h2>
                
                <!-- Tambahkan konten di sini -->
                <div class="grid grid-cols-3 gap-4">
                    <!-- Cards, charts, dll -->
                </div>
            </div>
        `;
    }
};
```

### 2. Menambah Halaman Baru

1. Buat file baru di `pages/`, misal `pages/inventory.js`
2. Buat komponen dengan format yang sama:
```javascript
const InventoryPage = {
    render: () => {
        return `<div>Konten Inventory</div>`;
    }
};
```
3. Import di `index.html`:
```html
<script src="pages/inventory.js"></script>
```
4. Tambahkan ke router di `script.js`:
```javascript
const router = {
    1: DashboardPage,
    // ... pages lain
    8: InventoryPage  // page baru
};
```

### 3. Styling dengan Tailwind CSS

Gunakan class Tailwind langsung di HTML string:
- Layout: `flex`, `grid`, `space-y-4`
- Colors: `bg-blue-500`, `text-gray-800`
- Spacing: `p-4`, `m-2`, `gap-4`
- Responsive: `md:grid-cols-3`, `lg:text-xl`

Dokumentasi: https://tailwindcss.com/docs

## Tips Development

1. **Modular**: Setiap page terpisah, mudah maintain
2. **Reusable**: Bisa buat komponen kecil (cards, buttons) di file terpisah
3. **Scalable**: Tinggal tambah file baru untuk fitur baru
4. **Simple**: Tidak perlu build tools, langsung buka di browser

## Cara Menjalankan

Buka `index.html` di browser. Tidak perlu server atau build process.
