# Immersive 3D Web Experience

Proyek interaktif 3D Web menggunakan React Three Fiber, @react-three/drei, dan GSAP, berjalan di atas Vite untuk performa maksimal.

## 🚀 Fitur Utama
- **React Three Fiber (R3F)**: Declarative 3D di ekosistem React.
- **GSAP ScrollTrigger**: Animasi kamera dan model berbasis *scroll* tinggi halaman (Scrubbing).
- **Vite**: *Build tool* dan perutean *development* kilat.
- **Docker Ready**: Siap untuk dipasang di segala *environment* dengan image berukuran ringkas, dibangun dalam 2 tahap (*multi-stage build*).

## 🛠️ Persyaratan
- Node.js (v18+)
- Docker & Docker Compose (Opsional, untuk containerization)

## 📦 Menjalankan Proyek Secara Lokal

1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Jalankan Server Development:**
   ```bash
   npm run dev
   ```

## 🐳 Menjalankan via Docker

Untuk menjalankan melalui Docker yang sangat terisolasi dan identik dengan *production*:
```bash
docker-compose up --build -d
```
Aplikasi akan secara otomatis di- *serve* melalui NGINX dan bisa diakses dalam *browser* di `http://localhost:9005`.
