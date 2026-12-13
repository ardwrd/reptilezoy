import {url} from './navigation';
export type AdminPreview={title:string;group:string;mode:'list'|'form'|'detail';fields:string[];data:string[][];links:string[][]};
export const screens:Record<string,AdminPreview>={
  "produk": {
    "title": "Daftar Produk",
    "group": "produk",
    "mode": "list",
    "fields": [
      "Nama produk",
      "Kategori",
      "Harga",
      "Stok",
      "Status"
    ],
    "data": [
      [
        "Leopard Gecko",
        "Gecko",
        "Rp350.000",
        "1",
        "Tersedia"
      ],
      [
        "Feeding Bowl",
        "Perlengkapan",
        "Rp45.000",
        "8",
        "Tersedia"
      ],
      [
        "Tree Frog",
        "Kodok",
        "Rp250.000",
        "1",
        "Direservasi"
      ]
    ],
    "links": [
      [
        "Tambah Produk",
        "produk-tambah"
      ],
      [
        "Detail",
        "produk-detail"
      ],
      [
        "Edit",
        "produk-edit"
      ]
    ]
  },
  "produk-tambah": {
    "title": "Tambah Produk",
    "group": "produk",
    "mode": "form",
    "fields": [
      "Nama produk",
      "Kategori",
      "SKU",
      "Harga",
      "Stok",
      "Status publikasi",
      "Deskripsi"
    ],
    "data": [],
    "links": []
  },
  "produk-edit": {
    "title": "Edit Produk",
    "group": "produk",
    "mode": "form",
    "fields": [
      "Nama produk",
      "Kategori",
      "SKU",
      "Harga",
      "Stok",
      "Status publikasi",
      "Deskripsi"
    ],
    "data": [
      [
        "Leopard Gecko",
        "Gecko",
        "DEMO-001",
        "350000",
        "1",
        "Draft",
        "Contoh produk"
      ]
    ],
    "links": [
      [
        "Detail",
        "produk-detail"
      ]
    ]
  },
  "produk-detail": {
    "title": "Detail Produk",
    "group": "produk",
    "mode": "detail",
    "fields": [
      "Nama produk",
      "Kategori",
      "SKU",
      "Harga",
      "Status"
    ],
    "data": [
      [
        "Leopard Gecko",
        "Gecko",
        "DEMO-001",
        "Rp350.000",
        "Tersedia"
      ]
    ],
    "links": [
      [
        "Edit",
        "produk-edit"
      ],
      [
        "Riwayat stok",
        "stok"
      ]
    ]
  },
  "stok": {
    "title": "Riwayat Stok",
    "group": "stok",
    "mode": "list",
    "fields": [
      "Referensi",
      "Produk",
      "Perubahan",
      "Tanggal",
      "Keterangan"
    ],
    "data": [
      [
        "DEMO-ST01",
        "Leopard Gecko",
        "+1",
        "13 Des 2026",
        "Stok awal"
      ],
      [
        "DEMO-ST02",
        "Feeding Bowl",
        "+8",
        "13 Des 2026",
        "Stok masuk"
      ]
    ],
    "links": []
  },
  "kategori": {
    "title": "Kategori & Subkategori",
    "group": "kategori",
    "mode": "list",
    "fields": [
      "Nama kategori",
      "Induk",
      "Produk",
      "Status"
    ],
    "data": [
      [
        "Gecko",
        "—",
        "4",
        "Aktif"
      ],
      [
        "Kodok",
        "—",
        "2",
        "Aktif"
      ],
      [
        "Perlengkapan",
        "—",
        "6",
        "Aktif"
      ]
    ],
    "links": [
      [
        "Editor kategori",
        "kategori-editor"
      ]
    ]
  },
  "kategori-editor": {
    "title": "Editor Kategori",
    "group": "kategori",
    "mode": "form",
    "fields": [
      "Nama kategori",
      "Kategori induk",
      "Deskripsi",
      "Status"
    ],
    "data": [],
    "links": []
  },
  "pesanan": {
    "title": "Daftar Pesanan",
    "group": "pesanan",
    "mode": "list",
    "fields": [
      "Pesanan",
      "Pelanggan",
      "Produk",
      "Status"
    ],
    "data": [
      [
        "DEMO-001",
        "Pelanggan contoh A",
        "Leopard Gecko",
        "Menunggu konfirmasi"
      ],
      [
        "DEMO-002",
        "Pelanggan contoh B",
        "Feeding Bowl",
        "Diproses"
      ],
      [
        "DEMO-003",
        "Pelanggan contoh C",
        "Tree Frog",
        "Selesai"
      ]
    ],
    "links": [
      [
        "Buat Pesanan Manual",
        "pesanan-tambah"
      ],
      [
        "Detail",
        "pesanan-detail"
      ],
      [
        "Edit",
        "pesanan-edit"
      ]
    ]
  },
  "pesanan-tambah": {
    "title": "Buat Pesanan Manual",
    "group": "pesanan",
    "mode": "form",
    "fields": [
      "Pelanggan (nama contoh)",
      "Produk",
      "Jumlah",
      "Harga",
      "Ongkir",
      "Catatan"
    ],
    "data": [],
    "links": []
  },
  "pesanan-detail": {
    "title": "Detail Pesanan",
    "group": "pesanan",
    "mode": "detail",
    "fields": [
      "Referensi",
      "Pelanggan",
      "Produk",
      "Total",
      "Status"
    ],
    "data": [
      [
        "DEMO-001",
        "Pelanggan contoh A",
        "Leopard Gecko",
        "Rp350.000",
        "Menunggu konfirmasi"
      ]
    ],
    "links": [
      [
        "Edit pesanan",
        "pesanan-edit"
      ]
    ]
  },
  "pesanan-edit": {
    "title": "Edit Pesanan",
    "group": "pesanan",
    "mode": "form",
    "fields": [
      "Referensi",
      "Produk",
      "Jumlah",
      "Status pesanan",
      "Catatan"
    ],
    "data": [
      [
        "DEMO-001",
        "Leopard Gecko",
        "1",
        "Menunggu konfirmasi",
        ""
      ]
    ],
    "links": []
  },
  "pelanggan": {
    "title": "Daftar Pelanggan",
    "group": "pelanggan",
    "mode": "list",
    "fields": [
      "Nama",
      "Referensi",
      "Jumlah pesanan",
      "Status"
    ],
    "data": [
      [
        "Pelanggan contoh A",
        "DEMO-C01",
        "1",
        "Aktif"
      ],
      [
        "Pelanggan contoh B",
        "DEMO-C02",
        "1",
        "Aktif"
      ]
    ],
    "links": [
      [
        "Detail",
        "pelanggan-detail"
      ]
    ]
  },
  "pelanggan-detail": {
    "title": "Detail Pelanggan",
    "group": "pelanggan",
    "mode": "detail",
    "fields": [
      "Nama",
      "Referensi",
      "Pesanan"
    ],
    "data": [
      [
        "Pelanggan contoh A",
        "DEMO-C01",
        "DEMO-001"
      ]
    ],
    "links": [
      [
        "Detail pesanan",
        "pesanan-detail"
      ]
    ]
  },
  "homepage": {
    "title": "Homepage Management",
    "group": "homepage",
    "mode": "list",
    "fields": [
      "Section",
      "Urutan",
      "Status"
    ],
    "data": [
      [
        "Hero Banner",
        "1",
        "Published"
      ],
      [
        "Gecko Slider",
        "2",
        "Published"
      ],
      [
        "Featured Categories & Products",
        "3",
        "Draft"
      ]
    ],
    "links": [
      [
        "Hero Banner",
        "hero-editor"
      ],
      [
        "Gecko Slider",
        "gecko-slider"
      ],
      [
        "Featured Categories & Products",
        "featured"
      ]
    ]
  },
  "hero-editor": {
    "title": "Hero Banner Editor",
    "group": "homepage",
    "mode": "form",
    "fields": [
      "Headline",
      "Deskripsi",
      "Label CTA",
      "Link CTA",
      "Utility bar",
      "Status publikasi"
    ],
    "data": [],
    "links": []
  },
  "gecko-slider": {
    "title": "Gecko Slider Management",
    "group": "homepage",
    "mode": "list",
    "fields": [
      "Slide",
      "Judul",
      "Urutan",
      "Status"
    ],
    "data": [
      [
        "01",
        "Leopard Gecko",
        "1",
        "Published"
      ],
      [
        "02",
        "Crested Gecko",
        "2",
        "Draft"
      ]
    ],
    "links": []
  },
  "featured": {
    "title": "Featured Categories & Products",
    "group": "homepage",
    "mode": "list",
    "fields": [
      "Produk",
      "Kategori",
      "Urutan",
      "Status"
    ],
    "data": [
      [
        "Leopard Gecko",
        "Gecko",
        "1",
        "Published"
      ],
      [
        "Tree Frog",
        "Kodok",
        "2",
        "Draft"
      ]
    ],
    "links": []
  },
  "pameran": {
    "title": "Daftar Pameran & Kegiatan",
    "group": "pameran",
    "mode": "list",
    "fields": [
      "Kegiatan",
      "Tanggal",
      "Lokasi",
      "Status"
    ],
    "data": [
      [
        "Pameran contoh",
        "20 Des 2026",
        "Lokasi contoh",
        "Draft"
      ]
    ],
    "links": [
      [
        "Tambah Kegiatan",
        "pameran-tambah"
      ],
      [
        "Edit",
        "pameran-edit"
      ],
      [
        "Galeri",
        "pameran-galeri"
      ]
    ]
  },
  "pameran-tambah": {
    "title": "Tambah Kegiatan",
    "group": "pameran",
    "mode": "form",
    "fields": [
      "Nama kegiatan",
      "Tanggal",
      "Lokasi",
      "Booth",
      "Deskripsi",
      "Status publikasi"
    ],
    "data": [],
    "links": []
  },
  "pameran-edit": {
    "title": "Edit Kegiatan",
    "group": "pameran",
    "mode": "form",
    "fields": [
      "Nama kegiatan",
      "Tanggal",
      "Lokasi",
      "Booth",
      "Deskripsi",
      "Status publikasi"
    ],
    "data": [
      [
        "Pameran contoh",
        "2026-12-20",
        "Lokasi contoh",
        "",
        "",
        "Draft"
      ]
    ],
    "links": [
      [
        "Galeri",
        "pameran-galeri"
      ]
    ]
  },
  "pameran-galeri": {
    "title": "Detail Galeri Kegiatan",
    "group": "pameran",
    "mode": "detail",
    "fields": [
      "Nama kegiatan",
      "Jumlah foto",
      "Status"
    ],
    "data": [
      [
        "Pameran contoh",
        "0",
        "Draft"
      ]
    ],
    "links": []
  },
  "panduan": {
    "title": "Daftar Panduan Perawatan",
    "group": "panduan",
    "mode": "list",
    "fields": [
      "Judul",
      "Jenis hewan",
      "Video",
      "Status"
    ],
    "data": [
      [
        "Panduan Leopard Gecko",
        "Gecko",
        "Belum tersedia",
        "Draft"
      ],
      [
        "Panduan Tree Frog",
        "Kodok",
        "Belum tersedia",
        "Draft"
      ]
    ],
    "links": [
      [
        "Tambah Panduan",
        "panduan-tambah"
      ],
      [
        "Edit",
        "panduan-edit"
      ]
    ]
  },
  "panduan-tambah": {
    "title": "Tambah Panduan",
    "group": "panduan",
    "mode": "form",
    "fields": [
      "Judul",
      "Jenis hewan",
      "Deskripsi",
      "URL video",
      "Status publikasi"
    ],
    "data": [],
    "links": []
  },
  "panduan-edit": {
    "title": "Edit Panduan",
    "group": "panduan",
    "mode": "form",
    "fields": [
      "Judul",
      "Jenis hewan",
      "Deskripsi",
      "URL video",
      "Status publikasi"
    ],
    "data": [
      [
        "Panduan Leopard Gecko",
        "Gecko",
        "",
        "",
        "Draft"
      ]
    ],
    "links": []
  },
  "halaman": {
    "title": "Manajemen Halaman",
    "group": "halaman",
    "mode": "list",
    "fields": [
      "Halaman",
      "Status"
    ],
    "data": [
      [
        "Tentang Kami",
        "Draft"
      ],
      [
        "Cara Pemesanan",
        "Draft"
      ],
      [
        "Kebijakan Toko",
        "Draft"
      ]
    ],
    "links": [
      [
        "Tentang Kami",
        "tentang-editor"
      ],
      [
        "Cara Pemesanan",
        "cara-pemesanan-editor"
      ],
      [
        "Kebijakan Toko",
        "kebijakan-editor"
      ]
    ]
  },
  "tentang-editor": {
    "title": "Editor Tentang Kami",
    "group": "halaman",
    "mode": "form",
    "fields": [
      "Judul",
      "Subjudul",
      "Isi halaman",
      "Status publikasi"
    ],
    "data": [],
    "links": []
  },
  "cara-pemesanan-editor": {
    "title": "Editor Cara Pemesanan",
    "group": "halaman",
    "mode": "form",
    "fields": [
      "Judul",
      "Isi halaman",
      "Status publikasi"
    ],
    "data": [],
    "links": []
  },
  "kebijakan-editor": {
    "title": "Editor Kebijakan Toko",
    "group": "halaman",
    "mode": "form",
    "fields": [
      "Judul",
      "Isi kebijakan (belum disetujui)",
      "Status publikasi"
    ],
    "data": [],
    "links": []
  },
  "faq": {
    "title": "Manajemen FAQ",
    "group": "faq",
    "mode": "list",
    "fields": [
      "Pertanyaan",
      "Topik",
      "Status"
    ],
    "data": [
      [
        "Pertanyaan contoh",
        "Umum",
        "Draft"
      ]
    ],
    "links": []
  },
  "pengaturan": {
    "title": "General Settings & Branding",
    "group": "pengaturan",
    "mode": "form",
    "fields": [
      "Nama website",
      "Tagline",
      "Logo publik (nama file contoh)",
      "Favicon (nama file contoh)"
    ],
    "data": [
      [
        "Reptilezoy",
        "",
        "",
        ""
      ]
    ],
    "links": [
      [
        "Kontak",
        "kontak-settings"
      ],
      [
        "SEO",
        "seo-settings"
      ],
      [
        "Pemesanan",
        "pemesanan-settings"
      ]
    ]
  },
  "kontak-settings": {
    "title": "Kontak, Lokasi & Media Sosial",
    "group": "pengaturan",
    "mode": "form",
    "fields": [
      "WhatsApp (nomor contoh)",
      "Email (contoh)",
      "Alamat (contoh)",
      "Instagram URL"
    ],
    "data": [],
    "links": []
  },
  "seo-settings": {
    "title": "SEO Metadata",
    "group": "pengaturan",
    "mode": "form",
    "fields": [
      "Meta title",
      "Meta description",
      "Social preview"
    ],
    "data": [],
    "links": []
  },
  "pemesanan-settings": {
    "title": "Pengaturan Pemesanan & Pengiriman",
    "group": "pengaturan",
    "mode": "form",
    "fields": [
      "Ketentuan reservasi (belum disetujui)",
      "Ketentuan ongkir (belum disetujui)",
      "Catatan pengiriman"
    ],
    "data": [],
    "links": []
  },
  "pengguna": {
    "title": "Daftar Pengguna",
    "group": "pengguna",
    "mode": "list",
    "fields": [
      "Nama",
      "Role",
      "Status"
    ],
    "data": [
      [
        "Admin Demo",
        "Owner (contoh)",
        "Aktif"
      ],
      [
        "Editor Demo",
        "Editor (contoh)",
        "Aktif"
      ]
    ],
    "links": [
      [
        "Role & Permission",
        "role"
      ],
      [
        "Profil",
        "profil"
      ]
    ]
  },
  "role": {
    "title": "Role & Permission",
    "group": "role",
    "mode": "list",
    "fields": [
      "Modul",
      "Owner (contoh)",
      "Operasional (contoh)",
      "Editor (contoh)"
    ],
    "data": [
      [
        "Produk",
        "Ya",
        "Ya",
        "Tidak"
      ],
      [
        "Konten",
        "Ya",
        "Tidak",
        "Ya"
      ]
    ],
    "links": []
  },
  "profil": {
    "title": "Profil & Keamanan",
    "group": "pengguna",
    "mode": "form",
    "fields": [
      "Nama tampilan",
      "Email (contoh)"
    ],
    "data": [
      [
        "Admin Demo",
        "admin@example.invalid"
      ]
    ],
    "links": []
  },
  "media": {
    "title": "Media Library",
    "group": "media",
    "mode": "list",
    "fields": [
      "Nama file",
      "Jenis",
      "Ukuran",
      "Status"
    ],
    "data": [],
    "links": []
  }
};
export const menuPaths:Record<string,string>={"Dashboard":"","Produk":"produk","Kategori":"kategori","Riwayat Stok":"stok","Pesanan":"pesanan","Pelanggan":"pelanggan","Homepage":"homepage","Pameran & Kegiatan":"pameran","Panduan Perawatan":"panduan","Halaman":"halaman","FAQ":"faq","Media Library":"media","Pengaturan":"pengaturan","Pengguna":"pengguna","Role & Permission":"role"};
export const adminPath=(screen='')=>url('/admin/'+(screen?screen+'/':''));
