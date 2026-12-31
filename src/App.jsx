import React, { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } from 'react';
import {
  Activity, Radio, Compass, Waves, Database, Newspaper, Volume2, VolumeX,
  RefreshCw, ChevronLeft, ChevronRight, Maximize2, ZoomIn, ZoomOut, Play, Pause,
  RotateCcw, Share2, Search, CheckCircle2, X, Download, Info, Layers, ArrowRight, Navigation
} from 'lucide-react';

// ============================================================================
// DESIGN TOKENS & TYPOGRAPHY CONSTANTS (Warm Editorial)
// ============================================================================
const THEME = {
  bg: '#F5F3EF',
  surface: '#FAF8F5',
  border: '#D6D1C7',
  ink: '#1F1D1A',
  muted: '#6B655D',
  terracotta: '#C86D2D',
  slateBlue: '#3B6E8C',
  crimson: '#C93B2B',
};

const SERIF = { fontFamily: "Georgia, 'Times New Roman', serif" };

// ============================================================================
// REALISTIC BMKG INDONESIA DATASET (Initial State & Fallback)
// ============================================================================
const INITIAL_M5_QUAKES = [
  {
    id: 'bmkg-001',
    Tanggal: '31 Des 2026',
    Jam: '12:48:15 WIB',
    lat: -8.32,
    lon: 112.48,
    Lintang: '8.32 LS',
    Bujur: '112.48 BT',
    Magnitude: 5.8,
    Kedalaman: '24 km',
    depthNum: 24,
    Wilayah: '62 km Barat Daya Kab. Malang, Jawa Timur',
    Provinsi: 'Jawa Timur',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'IV Malang, III-IV Blitar, III Lumajang, II-III Yogyakarta',
    isLatest: true,
  },
  {
    id: 'bmkg-002',
    Tanggal: '31 Des 2026',
    Jam: '09:14:22 WIB',
    lat: 1.18,
    lon: 126.42,
    Lintang: '1.18 LU',
    Bujur: '126.42 BT',
    Magnitude: 6.2,
    Kedalaman: '18 km',
    depthNum: 18,
    Wilayah: '104 km Barat Laut Halmahera Barat, Maluku Utara',
    Provinsi: 'Maluku',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'IV Ternate, III-IV Halmahera Barat, III Manado',
  },
  {
    id: 'bmkg-003',
    Tanggal: '31 Des 2026',
    Jam: '06:05:10 WIB',
    lat: -8.54,
    lon: 113.15,
    Lintang: '8.54 LS',
    Bujur: '113.15 BT',
    Magnitude: 5.1,
    Kedalaman: '32 km',
    depthNum: 32,
    Wilayah: '58 km Tenggara Lumajang, Jawa Timur',
    Provinsi: 'Jawa Timur',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'III Lumajang, II-III Jember, II Malang',
  },
  {
    id: 'bmkg-004',
    Tanggal: '30 Des 2026',
    Jam: '23:20:44 WIB',
    lat: -3.72,
    lon: 101.24,
    Lintang: '3.72 LS',
    Bujur: '101.24 BT',
    Magnitude: 5.5,
    Kedalaman: '28 km',
    depthNum: 28,
    Wilayah: '79 km Barat Daya Bengkulu',
    Provinsi: 'Sumatra',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'III-IV Bengkulu, III Mukomuko',
  },
  {
    id: 'bmkg-005',
    Tanggal: '30 Des 2026',
    Jam: '18:45:02 WIB',
    lat: -9.38,
    lon: 118.92,
    Lintang: '9.38 LS',
    Bujur: '118.92 BT',
    Magnitude: 5.6,
    Kedalaman: '40 km',
    depthNum: 40,
    Wilayah: '46 km Barat Daya Sumba Barat Daya, NTT',
    Provinsi: 'Bali & Nusa Tenggara',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'III-IV Tambolaka, III Waingapu, II Bima',
  },
  {
    id: 'bmkg-006',
    Tanggal: '30 Des 2026',
    Jam: '14:11:39 WIB',
    lat: 3.55,
    lon: 95.88,
    Lintang: '3.55 LU',
    Bujur: '95.88 BT',
    Magnitude: 5.9,
    Kedalaman: '20 km',
    depthNum: 20,
    Wilayah: '64 km Barat Daya Meulaboh, Aceh',
    Provinsi: 'Sumatra',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'IV Meulaboh, III Banda Aceh, II-III Medan',
  },
  {
    id: 'bmkg-007',
    Tanggal: '30 Des 2026',
    Jam: '08:30:18 WIB',
    lat: -2.18,
    lon: 138.75,
    Lintang: '2.18 LS',
    Bujur: '138.75 BT',
    Magnitude: 5.3,
    Kedalaman: '15 km',
    depthNum: 15,
    Wilayah: '58 km Timur Laut Sarmi, Papua',
    Provinsi: 'Papua',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'III Sarmi, II Jayapura',
  },
  {
    id: 'bmkg-008',
    Tanggal: '29 Des 2026',
    Jam: '21:05:51 WIB',
    lat: -7.95,
    lon: 110.85,
    Lintang: '7.95 LS',
    Bujur: '110.85 BT',
    Magnitude: 5.0,
    Kedalaman: '36 km',
    depthNum: 36,
    Wilayah: '44 km Barat Daya Pacitan, Jawa Timur',
    Provinsi: 'Jawa Timur',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'III Pacitan, II-III Wonogiri',
  },
];

const INITIAL_FELT_QUAKES = [
  INITIAL_M5_QUAKES[0],
  {
    id: 'bmkg-f01',
    Tanggal: '31 Des 2026',
    Jam: '11:22:09 WIB',
    lat: -6.92,
    lon: 107.62,
    Lintang: '6.92 LS',
    Bujur: '107.62 BT',
    Magnitude: 3.7,
    Kedalaman: '10 km',
    depthNum: 10,
    Wilayah: 'Darat 16 km Tenggara Kota Bandung, Jawa Barat',
    Provinsi: 'Jawa Barat',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'II-III Bandung, II Cimahi, II Lembang',
  },
  {
    id: 'bmkg-f02',
    Tanggal: '31 Des 2026',
    Jam: '07:40:31 WIB',
    lat: -8.48,
    lon: 115.58,
    Lintang: '8.48 LS',
    Bujur: '115.58 BT',
    Magnitude: 4.3,
    Kedalaman: '14 km',
    depthNum: 14,
    Wilayah: 'Laut 22 km Tenggara Karangasem, Bali',
    Provinsi: 'Bali & Nusa Tenggara',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'III Karangasem, II-III Klungkung, II Denpasar',
  },
  {
    id: 'bmkg-f03',
    Tanggal: '30 Des 2026',
    Jam: '22:18:14 WIB',
    lat: -1.22,
    lon: 119.92,
    Lintang: '1.22 LS',
    Bujur: '119.92 BT',
    Magnitude: 4.1,
    Kedalaman: '12 km',
    depthNum: 12,
    Wilayah: 'Darat 14 km Timur Laut Kota Palu, Sulawesi Tengah',
    Provinsi: 'Sulawesi',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'III Palu, II-III Sigi, II Donggala',
  },
  {
    id: 'bmkg-f04',
    Tanggal: '30 Des 2026',
    Jam: '16:02:45 WIB',
    lat: -0.94,
    lon: 100.38,
    Lintang: '0.94 LS',
    Bujur: '100.38 BT',
    Magnitude: 4.6,
    Kedalaman: '20 km',
    depthNum: 20,
    Wilayah: 'Laut 35 km Barat Daya Padang, Sumatra Barat',
    Provinsi: 'Sumatra',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'III Padang, II Pariaman',
  },
  {
    id: 'bmkg-f05',
    Tanggal: '30 Des 2026',
    Jam: '10:15:30 WIB',
    lat: -3.68,
    lon: 128.22,
    Lintang: '3.68 LS',
    Bujur: '128.22 BT',
    Magnitude: 4.4,
    Kedalaman: '16 km',
    depthNum: 16,
    Wilayah: 'Laut 19 km Timur Ambon, Maluku',
    Provinsi: 'Maluku',
    Potensi: 'Tidak berpotensi tsunami',
    Dirasakan: 'III Ambon, II Haruku',
  },
];

const NEWS_ARTICLES = [
  {
    id: 'n1',
    region: 'Jawa Timur',
    source: 'Kompas Regional',
    time: '18 menit lalu',
    title: 'Analisis BMKG Terkait Gempa M 5,8 Selatan Malang: Aktivitas Subduksi Lempeng Indo-Australia',
    excerpt: 'BMKG menjelaskan episentrum berada di kedalaman menengah 24 km sehingga getaran dirasakan cukup luas di Jawa Timur hingga DIY namun tidak memicu tsunami.',
  },
  {
    id: 'n2',
    region: 'Maluku',
    source: 'Antara News',
    time: '2 jam lalu',
    title: 'Warga Halmahera Barat dan Ternate Tetap Tenang Pascagempa M 6,2 Laut Maluku',
    excerpt: 'BPBD setempat melaporkan belum ada kerusakan bangunan berat dan terus memantau potensi gempa susulan di sepanjang jalur megathrust Laut Maluku.',
  },
  {
    id: 'n3',
    region: 'Sumatra',
    source: 'Tempo.co',
    time: '5 jam lalu',
    title: 'Kesiapsiagaan Jalur Evakuasi Pesisir Barat Sumatra Diperkuat Menjelang Akhir Tahun',
    excerpt: 'Pemerintah daerah bersama relawan kebencanaan memperbarui rambu jalur evakuasi dan sirine peringatan dini di wilayah pesisir Meulaboh dan Bengkulu.',
  },
  {
    id: 'n4',
    region: 'Bali & Nusa Tenggara',
    source: 'Detik Bali',
    time: '8 jam lalu',
    title: 'Getaran Gempa M 4,3 Karangasem Terasa Singkat, Aktivitas Wisata Berjalan Normal',
    excerpt: 'Pengelola akomodasi wisata di Bali Timur melakukan inspeksi visual rutin pascagetaran dan memastikan seluruh fasilitas aman bagi pengunjung.',
  },
  {
    id: 'n5',
    region: 'Sulawesi',
    source: 'Tribun Palu',
    time: '12 jam lalu',
    title: 'Edukasi Bangunan Tahan Gempa untuk Komunitas Sekolah di Sulawesi Tengah',
    excerpt: 'Rangkaian simulasi evakuasi mandiri digelar di Palu dan Sigi untuk meningkatkan kewaspadaan masyarakat terhadap dinamika sesar aktif lokal.',
  },
  {
    id: 'n6',
    region: 'Jawa Timur',
    source: 'Radar Malang',
    time: '1 hari lalu',
    title: 'BPBD Kota Malang Imbau Warga Periksa Struktur Rumah dan Siapkan Tas Siaga Bencana',
    excerpt: 'Langkah mitigasi sederhana seperti mengamankan lemari tinggi dan mengetahui titik kumpul keluarga dinilai sangat efektif mengurangi risiko saat gempa.',
  },
];

const MMI_SCALE = [
  { roman: 'I', label: 'Tidak Dirasakan', color: '#E6E1D6', text: '#1F1D1A', desc: 'Getaran tidak dirasakan oleh manusia, hanya tercatat oleh seismograf.' },
  { roman: 'II', label: 'Lemah', color: '#D8DEC8', text: '#1F1D1A', desc: 'Dirasakan beberapa orang dalam keadaan diam; benda ringan bergoyang.' },
  { roman: 'III', label: 'Lemah', color: '#C9D8B6', text: '#1F1D1A', desc: 'Getaran terasa nyata di dalam rumah seperti ada truk besar melintas.' },
  { roman: 'IV', label: 'Ringan', color: '#E7D188', text: '#1F1D1A', desc: 'Pintu dan jendela berderik, gerabah pecah bila tidak stabil.' },
  { roman: 'V', label: 'Sedang', color: '#E6B566', text: '#1F1D1A', desc: 'Dirasakan hampir seluruh penduduk; barang terpelanting dan plester retak.' },
  { roman: 'VI', label: 'Kuat', color: '#DE924B', text: '#FFFFFF', desc: 'Semua orang terkejut dan berlari keluar; kerusakan ringan pada bangunan.' },
  { roman: 'VII', label: 'Sangat Kuat', color: '#C86D2D', text: '#FFFFFF', desc: 'Kerusakan kecil pada bangunan baik, cukup berat pada bangunan lemah.' },
  { roman: 'VIII', label: 'Parah', color: '#C94B2B', text: '#FFFFFF', desc: 'Dinding bangunan retak besar, cerobong dan tiang dapat roboh.' },
  { roman: 'IX-XII', label: 'Ekstrem', color: '#8F1D14', text: '#FFFFFF', desc: 'Kerusakan berat hingga total pada infrastruktur; permukaan tanah bergeser.' },
];

const PRESET_CITIES = [
  { name: 'Malang, Jawa Timur', lat: -7.9666, lon: 112.6326 },
  { name: 'Jakarta', lat: -6.2088, lon: 106.8456 },
  { name: 'Bandung, Jawa Barat', lat: -6.9175, lon: 107.6191 },
  { name: 'Surabaya, Jawa Timur', lat: -7.2575, lon: 112.7521 },
  { name: 'Denpasar, Bali', lat: -8.6705, lon: 115.2126 },
  { name: 'Makassar, Sulsel', lat: -5.1477, lon: 119.4327 },
];

// ============================================================================
// SEISMIC VECTOR & WAVE PHYSICS UTILITIES (utils/seismicVector.ts)
// ============================================================================
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function calculateBearing(lat1, lon1, lat2, lon2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;
  const dLon = toRad(lon2 - lon1);
  const y = Math.sin(dLon) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLon);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function getOrientationLabel(azimuthDeg) {
  const norm = azimuthDeg % 180;
  if (norm < 22.5 || norm >= 157.5) return 'Utara – Selatan';
  if (norm < 67.5) return 'Timur Laut – Barat Daya';
  if (norm < 112.5) return 'Barat – Timur';
  return 'Barat Laut – Tenggara';
}

function computeSeismicVectorModel(mainQuake, allQuakes) {
  const M = parseFloat(mainQuake.Magnitude) || 5.0;
  // Wells & Coppersmith empirical subsurface rupture length: L = 10^(0.5 * M - 1.8) km
  const faultLengthKm = Math.pow(10, 0.5 * M - 1.8);
  // Bath's law max expected aftershock magnitude: M_est = M - 1.2
  const maxAftershockMag = Math.max(2.0, M - 1.2);
  // Dominant orientation from nearest cluster earthquakes
  const neighbors = allQuakes
    .filter((q) => q.id !== mainQuake.id)
    .map((q) => ({
      ...q,
      dist: haversineKm(mainQuake.lat, mainQuake.lon, q.lat, q.lon),
    }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 3);

  let azimuthDeg = 102;
  if (neighbors.length > 0 && neighbors[0].dist < 1400) {
    azimuthDeg = calculateBearing(mainQuake.lat, mainQuake.lon, neighbors[0].lat, neighbors[0].lon);
  }
  const orientationLabel = getOrientationLabel(azimuthDeg);
  const aftershockRadiusKm = Math.max(35, faultLengthKm * 2.4);

  return {
    faultLengthKm,
    maxAftershockMag,
    azimuthDeg,
    orientationLabel,
    aftershockRadiusKm,
  };
}

// ============================================================================
// INDONESIAN ARCHIPELAGO MAP GEOMETRY (Offline-Ready & Sandbox-Safe)
// ============================================================================
const MAP_BOUNDS = { minLon: 94.0, maxLon: 142.0, minLat: -11.5, maxLat: 6.5 };
const SVG_W = 1200;
const SVG_H = 450;

function project(lat, lon) {
  return {
    x: ((lon - MAP_BOUNDS.minLon) / (MAP_BOUNDS.maxLon - MAP_BOUNDS.minLon)) * SVG_W,
    y: ((MAP_BOUNDS.maxLat - lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) * SVG_H,
  };
}

function kmToSvgRadius(km) {
  const pxPerDeg = SVG_W / (MAP_BOUNDS.maxLon - MAP_BOUNDS.minLon);
  return (km / 111.32) * pxPerDeg;
}

const ISLANDS = [
  [[5.55, 95.32], [5.25, 97.45], [3.85, 98.75], [2.95, 99.85], [1.85, 101.1], [0.9, 102.4], [0.0, 103.7], [-1.3, 104.5], [-2.7, 105.7], [-4.3, 105.8], [-5.8, 105.7], [-5.8, 104.5], [-4.9, 103.6], [-3.6, 102.1], [-2.2, 100.8], [-0.8, 100.2], [0.6, 99.1], [1.7, 98.6], [2.7, 97.4], [3.8, 96.4], [4.7, 95.5]],
  [[-1.6, 105.7], [-2.1, 106.2], [-2.9, 106.6], [-2.7, 105.9], [-2.0, 105.4]],
  [[-5.95, 105.9], [-6.15, 106.8], [-6.35, 108.3], [-6.9, 109.7], [-6.7, 111.1], [-6.95, 112.7], [-7.55, 113.8], [-8.1, 114.4], [-8.7, 114.3], [-8.4, 112.8], [-8.25, 111.3], [-7.8, 109.6], [-7.6, 107.8], [-7.0, 106.4], [-6.45, 105.5]],
  [[-8.1, 114.5], [-8.15, 115.6], [-8.8, 115.5], [-8.7, 115.0], [-8.4, 114.5]],
  [[-8.2, 116.0], [-8.25, 116.7], [-8.9, 116.5], [-8.85, 116.0]],
  [[-8.3, 116.8], [-8.15, 118.0], [-8.4, 119.1], [-8.9, 119.0], [-9.0, 117.7], [-8.95, 116.9]],
  [[-8.4, 119.9], [-8.15, 121.3], [-8.3, 122.9], [-8.7, 122.8], [-8.9, 121.4], [-8.75, 119.9]],
  [[-9.4, 118.9], [-9.5, 120.2], [-10.2, 120.7], [-10.3, 119.7], [-9.8, 118.9]],
  [[-8.4, 127.2], [-8.9, 126.1], [-9.5, 124.8], [-10.2, 123.5], [-9.8, 123.5], [-9.0, 124.9], [-8.3, 126.3]],
  [[1.3, 109.7], [2.1, 111.5], [3.2, 114.5], [4.2, 116.0], [4.1, 117.7], [2.2, 118.0], [0.9, 118.9], [-0.4, 117.6], [-1.9, 116.5], [-3.4, 116.0], [-3.6, 114.6], [-3.1, 113.3], [-3.3, 111.5], [-2.5, 110.2], [-0.8, 109.3], [0.5, 108.9]],
  [[1.5, 125.1], [0.8, 124.3], [0.5, 123.1], [0.9, 121.8], [0.7, 120.6], [-0.1, 119.9], [-1.1, 119.3], [-2.6, 118.9], [-3.5, 119.3], [-4.8, 119.5], [-5.6, 119.8], [-5.5, 120.5], [-4.1, 120.4], [-2.9, 121.0], [-3.5, 122.2], [-4.9, 122.4], [-5.0, 123.0], [-3.7, 122.7], [-2.6, 122.2], [-1.8, 121.5], [-1.2, 122.9], [-0.9, 123.5], [-1.4, 121.8], [-0.6, 120.9], [0.2, 121.2], [0.4, 123.0], [1.1, 124.8]],
  [[2.2, 127.9], [1.5, 128.7], [0.7, 128.7], [0.1, 128.0], [-0.8, 128.2], [-0.9, 127.8], [0.2, 127.5], [1.2, 127.4]],
  [[-2.8, 128.2], [-2.9, 129.6], [-3.4, 130.8], [-3.9, 130.7], [-3.5, 129.3], [-3.3, 127.9]],
  [[-0.4, 131.2], [-1.3, 132.4], [-1.6, 134.1], [-2.7, 134.8], [-2.4, 136.4], [-1.9, 138.2], [-2.6, 141.0], [-9.1, 141.0], [-8.4, 139.2], [-7.5, 138.1], [-6.1, 137.4], [-5.2, 135.8], [-4.2, 133.9], [-3.5, 132.6], [-2.3, 131.7], [-1.1, 130.8]],
];

const NEIGHBORS = [
  [[6.5, 100.0], [5.8, 101.6], [4.6, 103.4], [2.4, 103.9], [1.3, 104.1], [1.25, 103.6], [2.1, 102.3], [4.8, 100.5]],
  [[4.2, 114.0], [5.2, 115.5], [6.8, 116.8], [6.2, 118.2], [4.5, 118.8], [4.1, 117.7], [4.2, 116.0], [2.1, 111.5], [1.3, 109.7]],
  [[-2.6, 141.0], [-3.2, 142.2], [-9.1, 142.2], [-9.1, 141.0]],
];

const TECTONIC_LINES = [
  [[5.8, 94.0], [3.5, 95.3], [1.2, 96.7], [-1.2, 98.3], [-3.8, 99.8], [-6.1, 102.5], [-7.8, 105.5], [-8.9, 108.5], [-9.6, 112.0], [-10.2, 115.5], [-10.6, 119.5], [-10.4, 123.5]],
  [[-8.5, 126.5], [-6.5, 129.8], [-4.2, 131.5], [-1.8, 130.2]],
  [[3.0, 126.0], [1.0, 126.3], [-1.2, 126.2]],
];

function toPath(pts, closed = true) {
  return (
    pts
      .map((p, i) => {
        const { x, y } = project(p[0], p[1]);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ') + (closed ? ' Z' : '')
  );
}

// ============================================================================
// GLOBAL CONTEXT (15s Polling, Web Audio API Alarm, PWA Prompt, Toast)
// ============================================================================
const SeismoContext = createContext(null);

function useSeismo() {
  return useContext(SeismoContext);
}

function SeismoProvider({ children }) {
  const [route, setRoute] = useState('/');
  const [m5Quakes, setM5Quakes] = useState(INITIAL_M5_QUAKES);
  const [feltQuakes, setFeltQuakes] = useState(INITIAL_FELT_QUAKES);
  const [selectedQuake, setSelectedQuake] = useState(INITIAL_M5_QUAKES[0]);
  const [countdown, setCountdown] = useState(15);
  const [lastUpdated, setLastUpdated] = useState(() =>
    new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB'
  );
  const [isLive, setIsLive] = useState(false);
  const [alarmEnabled, setAlarmEnabled] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [toast, setToast] = useState(null);
  const audioCtxRef = useRef(null);
  const alarmEnabledRef = useRef(false);

  useEffect(() => {
    alarmEnabledRef.current = alarmEnabled;
  }, [alarmEnabled]);

  const allQuakes = useMemo(() => {
    const map = new Map();
    [...m5Quakes, ...feltQuakes].forEach((q) => map.set(q.id, q));
    return Array.from(map.values());
  }, [m5Quakes, feltQuakes]);

  const showToast = useCallback((message, tone = 'info') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 3200);
  }, []);

  const playAlarm = useCallback((strong = true) => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = strong ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(strong ? 784 : 587.33, now);
      osc.frequency.setValueAtTime(strong ? 587.33 : 659.25, now + 0.16);
      osc.frequency.setValueAtTime(strong ? 880 : 784, now + 0.32);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.14, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    } catch {
      // Audio playback skipped if unsupported
    }
  }, []);

  const toggleAlarm = useCallback(() => {
    setAlarmEnabled((prev) => {
      const next = !prev;
      if (next) {
        playAlarm(false);
        showToast('Alarm Web Audio API aktif untuk gempa M ≥ 5.0', 'success');
      } else {
        showToast('Alarm suara dinonaktifkan', 'info');
      }
      return next;
    });
  }, [playAlarm, showToast]);

  const pollBMKG = useCallback(
    async (manual = false) => {
      try {
        const res = await fetch('https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.json', { cache: 'no-store' });
        if (!res.ok) throw new Error('Network/CORS');
        const json = await res.json();
        const items = json?.Infogempa?.gempa;
        if (Array.isArray(items) && items.length > 0) {
          const parsed = items.map((g, i) => {
            const [latStr, lonStr] = (g.Coordinates || '-8.3,112.4').split(',');
            return {
              id: `live-${i}-${g.Jam}`,
              Tanggal: g.Tanggal,
              Jam: g.Jam,
              lat: parseFloat(latStr),
              lon: parseFloat(lonStr),
              Lintang: g.Lintang,
              Bujur: g.Bujur,
              Magnitude: parseFloat(g.Magnitude),
              Kedalaman: g.Kedalaman,
              depthNum: parseInt(g.Kedalaman, 10) || 15,
              Wilayah: g.Wilayah,
              Provinsi: g.Wilayah.split(',').pop()?.trim() || 'Indonesia',
              Potensi: g.Potensi || 'Tidak berpotensi tsunami',
              Dirasakan: g.Dirasakan || '',
              isLatest: i === 0,
            };
          });
          setM5Quakes(parsed);
          setIsLive(true);
          if (alarmEnabledRef.current && parsed[0]?.Magnitude >= 5.0) {
            playAlarm(true);
          }
          if (manual) showToast('Data BMKG langsung berhasil diperbarui', 'success');
        }
      } catch {
        setIsLive(false);
        if (alarmEnabledRef.current) {
          playAlarm(true);
        }
        if (manual) showToast('Mode Simulasi Aktif (CORS BMKG dibatasi sandbox)', 'info');
      }
      setLastUpdated(
        new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB'
      );
      setCountdown(15);
    },
    [playAlarm, showToast]
  );

  // 15-second auto-polling interval
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          pollBMKG(false);
          return 15;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [pollBMKG]);

  // PWA Install Prompt after 2 minutes
  useEffect(() => {
    const pwaTimer = setTimeout(() => {
      setShowInstallModal(true);
    }, 120000);
    return () => clearTimeout(pwaTimer);
  }, []);

  const openInSimulation = useCallback((quake) => {
    setSelectedQuake(quake);
    setRoute('/simulasi');
  }, []);

  return (
    <SeismoContext.Provider
      value={{
        route,
        setRoute,
        m5Quakes,
        feltQuakes,
        allQuakes,
        selectedQuake,
        setSelectedQuake,
        countdown,
        lastUpdated,
        isLive,
        alarmEnabled,
        toggleAlarm,
        playAlarm,
        pollBMKG,
        showInstallModal,
        setShowInstallModal,
        showToast,
        toast,
        openInSimulation,
      }}
    >
      {children}
    </SeismoContext.Provider>
  );
}

// ============================================================================
// INTERACTIVE ARCHIPELAGO MAP (Topo Editorial & Satellite Toggle)
// ============================================================================
function SeismoGlobeMap({
  quakes = [],
  selectedQuake,
  onSelectQuake,
  mapStyle = 'topo',
  showTectonic = true,
  showAftershock = false,
  waveRadiusKm = null,
  vectorModel = null,
  focusTrigger = 0,
}) {
  const [vb, setVb] = useState({ x: 0, y: 0, w: SVG_W, h: SVG_H });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, vbX: 0, vbY: 0 });
  const svgRef = useRef(null);

  const isSat = mapStyle === 'satelit';

  const flyTo = useCallback((lat, lon, zoom = 2.6) => {
    const pt = project(lat, lon);
    const w = SVG_W / zoom;
    const h = SVG_H / zoom;
    setVb({ x: pt.x - w / 2, y: pt.y - h / 2, w, h });
  }, []);

  useEffect(() => {
    if (selectedQuake && focusTrigger > 0) {
      flyTo(selectedQuake.lat, selectedQuake.lon, 2.5);
    }
  }, [selectedQuake, focusTrigger, flyTo]);

  const zoom = (factor) => {
    setVb((prev) => {
      const newW = Math.max(SVG_W / 6, Math.min(SVG_W * 1.15, prev.w / factor));
      const newH = (newW / SVG_W) * SVG_H;
      return {
        x: prev.x + (prev.w - newW) / 2,
        y: prev.y + (prev.h - newH) / 2,
        w: newW,
        h: newH,
      };
    });
  };

  const resetView = () => setVb({ x: 0, y: 0, w: SVG_W, h: SVG_H });

  const handlePointerDown = (e) => {
    if (e.target.closest('.quake-pin')) return;
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, vbX: vb.x, vbY: vb.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const dx = ((e.clientX - dragRef.current.startX) / rect.width) * vb.w;
    const dy = ((e.clientY - dragRef.current.startY) / rect.height) * vb.h;
    setVb((prev) => ({ ...prev, x: dragRef.current.vbX - dx, y: dragRef.current.vbY - dy }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const selectedPt = selectedQuake ? project(selectedQuake.lat, selectedQuake.lon) : null;

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{
        background: isSat
          ? 'radial-gradient(circle at 50% 45%, #192638 0%, #0F1724 60%, #090E17 100%)'
          : 'radial-gradient(circle at 50% 45%, #EBE6DC 0%, #E2DBD0 60%, #D8D0C3 100%)',
      }}
    >
      <svg
        ref={svgRef}
        viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        preserveAspectRatio="xMidYMid meet"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={(e) => {
          e.preventDefault();
          zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2);
        }}
        className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
      >
        <defs>
          <radialGradient id="stressLobeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={THEME.terracotta} stopOpacity="0.42" />
            <stop offset="100%" stopColor={THEME.terracotta} stopOpacity="0.04" />
          </radialGradient>
        </defs>

        {Array.from({ length: 12 }, (_, i) => 96 + i * 4).map((lon) => {
          const p1 = project(MAP_BOUNDS.maxLat, lon);
          const p2 = project(MAP_BOUNDS.minLat, lon);
          return (
            <line
              key={`lon-${lon}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={isSat ? '#334155' : '#C8C1B4'}
              strokeWidth="0.6"
              strokeOpacity="0.55"
            />
          );
        })}
        {[-9, -6, -3, 0, 3, 6].map((lat) => {
          const p1 = project(lat, MAP_BOUNDS.minLon);
          const p2 = project(lat, MAP_BOUNDS.maxLon);
          return (
            <line
              key={`lat-${lat}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={lat === 0 ? (isSat ? '#38BDF8' : THEME.slateBlue) : isSat ? '#334155' : '#C8C1B4'}
              strokeWidth={lat === 0 ? '0.9' : '0.6'}
              strokeDasharray={lat === 0 ? '5,4' : undefined}
              strokeOpacity={lat === 0 ? '0.5' : '0.55'}
            />
          );
        })}

        {showTectonic &&
          TECTONIC_LINES.map((line, i) => (
            <path
              key={`tect-${i}`}
              d={toPath(line, false)}
              fill="none"
              stroke={THEME.crimson}
              strokeWidth="1.2"
              strokeDasharray="5,4"
              strokeOpacity={isSat ? '0.75' : '0.55'}
            />
          ))}

        {NEIGHBORS.map((poly, i) => (
          <path
            key={`nb-${i}`}
            d={toPath(poly)}
            fill={isSat ? '#1E293B' : '#EAE4D9'}
            stroke={isSat ? '#475569' : '#C7BFA9'}
            strokeWidth="0.7"
          />
        ))}

        {ISLANDS.map((poly, i) => (
          <path
            key={`isl-${i}`}
            d={toPath(poly)}
            fill={isSat ? '#27384E' : '#F7F4EE'}
            stroke={isSat ? '#64748B' : '#9B9283'}
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        ))}

        {[
          { text: 'SUMATRA', lat: 0.2, lon: 101.2 },
          { text: 'JAWA', lat: -7.1, lon: 110.2 },
          { text: 'KALIMANTAN', lat: -0.6, lon: 113.5 },
          { text: 'SULAWESI', lat: -1.9, lon: 120.5 },
          { text: 'MALUKU', lat: -2.0, lon: 128.5 },
          { text: 'PAPUA', lat: -4.2, lon: 137.0 },
        ].map((lbl) => {
          const pt = project(lbl.lat, lbl.lon);
          return (
            <text
              key={lbl.text}
              x={pt.x}
              y={pt.y}
              textAnchor="middle"
              fill={isSat ? '#94A3B8' : '#7A7367'}
              fontSize="9"
              fontWeight="700"
              letterSpacing="2"
              pointerEvents="none"
            >
              {lbl.text}
            </text>
          );
        })}

        {vectorModel && selectedPt && (
          <g transform={`translate(${selectedPt.x}, ${selectedPt.y}) rotate(${vectorModel.azimuthDeg - 90})`} pointerEvents="none">
            <ellipse
              cx={kmToSvgRadius(vectorModel.aftershockRadiusKm * 1.15)}
              cy="0"
              rx={kmToSvgRadius(vectorModel.aftershockRadiusKm * 0.9)}
              ry={kmToSvgRadius(vectorModel.aftershockRadiusKm * 0.42)}
              fill="url(#stressLobeGrad)"
              stroke={THEME.terracotta}
              strokeWidth="0.8"
              strokeDasharray="3,2"
            />
            <ellipse
              cx={-kmToSvgRadius(vectorModel.aftershockRadiusKm * 1.15)}
              cy="0"
              rx={kmToSvgRadius(vectorModel.aftershockRadiusKm * 0.9)}
              ry={kmToSvgRadius(vectorModel.aftershockRadiusKm * 0.42)}
              fill="url(#stressLobeGrad)"
              stroke={THEME.terracotta}
              strokeWidth="0.8"
              strokeDasharray="3,2"
            />
            <line
              x1={-kmToSvgRadius(vectorModel.aftershockRadiusKm * 1.5)}
              y1="0"
              x2={kmToSvgRadius(vectorModel.aftershockRadiusKm * 1.5)}
              y2="0"
              stroke={THEME.terracotta}
              strokeWidth="1.4"
              strokeOpacity="0.9"
            />
            <polygon
              points={`${kmToSvgRadius(vectorModel.aftershockRadiusKm * 1.65)},0 ${kmToSvgRadius(vectorModel.aftershockRadiusKm * 1.35)},-4 ${kmToSvgRadius(vectorModel.aftershockRadiusKm * 1.35)},4`}
              fill={THEME.terracotta}
            />
            <polygon
              points={`${-kmToSvgRadius(vectorModel.aftershockRadiusKm * 1.65)},0 ${-kmToSvgRadius(vectorModel.aftershockRadiusKm * 1.35)},-4 ${-kmToSvgRadius(vectorModel.aftershockRadiusKm * 1.35)},4`}
              fill={THEME.terracotta}
            />
          </g>
        )}

        {showAftershock && selectedPt && vectorModel && (
          <circle
            cx={selectedPt.x}
            cy={selectedPt.y}
            r={kmToSvgRadius(vectorModel.aftershockRadiusKm)}
            fill={THEME.terracotta}
            fillOpacity="0.1"
            stroke={THEME.terracotta}
            strokeWidth="1"
            strokeDasharray="4,3"
            pointerEvents="none"
          />
        )}

        {waveRadiusKm && selectedPt && (
          <g pointerEvents="none">
            {waveRadiusKm.p > 0 && (
              <circle
                cx={selectedPt.x}
                cy={selectedPt.y}
                r={kmToSvgRadius(waveRadiusKm.p)}
                fill={THEME.slateBlue}
                fillOpacity="0.08"
                stroke={THEME.slateBlue}
                strokeWidth="1.8"
              />
            )}
            {waveRadiusKm.s > 0 && (
              <circle
                cx={selectedPt.x}
                cy={selectedPt.y}
                r={kmToSvgRadius(waveRadiusKm.s)}
                fill={THEME.terracotta}
                fillOpacity="0.12"
                stroke={THEME.terracotta}
                strokeWidth="2.2"
              />
            )}
          </g>
        )}

        {quakes.map((q) => {
          const pt = project(q.lat, q.lon);
          const isSelected = selectedQuake?.id === q.id;
          const color =
            q.Magnitude >= 6.0 ? THEME.crimson : q.Magnitude >= 5.0 ? THEME.terracotta : THEME.slateBlue;
          const r = Math.max(4.5, Math.min(9.5, q.Magnitude * 1.15));

          return (
            <g
              key={q.id}
              className="quake-pin cursor-pointer"
              transform={`translate(${pt.x}, ${pt.y})`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectQuake && onSelectQuake(q);
              }}
            >
              {isSelected && (
                <>
                  <circle r={r} fill="none" stroke={THEME.crimson} strokeWidth="2">
                    <animate attributeName="r" from={r} to={r * 4.2} dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.9" to="0" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle r={r} fill="none" stroke={THEME.crimson} strokeWidth="1.4">
                    <animate attributeName="r" from={r} to={r * 3.4} dur="2s" begin="0.7s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.75" to="0" dur="2s" begin="0.7s" repeatCount="indefinite" />
                  </circle>
                </>
              )}
              <circle
                r={isSelected ? r + 1.5 : r}
                fill={isSelected ? THEME.crimson : color}
                fillOpacity="0.92"
                stroke={isSat ? '#0F1724' : '#FAF8F5'}
                strokeWidth={isSelected ? 2 : 1.2}
              />
            </g>
          );
        })}
      </svg>

      <div
        className="absolute bottom-4 right-4 z-20 flex flex-col gap-1 p-1 rounded-2xl border shadow-sm backdrop-blur-md"
        style={{ backgroundColor: 'rgba(250, 248, 245, 0.92)', borderColor: THEME.border }}
      >
        <button onClick={() => zoom(1.35)} className="p-2 rounded-xl hover:bg-[#EAE5DC] transition-colors" title="Perbesar">
          <ZoomIn className="w-4 h-4 text-[#1F1D1A]" />
        </button>
        <button onClick={() => zoom(1 / 1.35)} className="p-2 rounded-xl hover:bg-[#EAE5DC] transition-colors" title="Perkecil">
          <ZoomOut className="w-4 h-4 text-[#1F1D1A]" />
        </button>
        <div className="h-px mx-1.5" style={{ backgroundColor: THEME.border }} />
        <button onClick={resetView} className="p-2 rounded-xl hover:bg-[#EAE5DC] transition-colors" title="Reset Indonesia">
          <Maximize2 className="w-4 h-4 text-[#1F1D1A]" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// FLOATING NAVIGATION DOCK
// ============================================================================
function FloatingNavDock() {
  const {
    route,
    setRoute,
    isLive,
    countdown,
    alarmEnabled,
    toggleAlarm,
    pollBMKG,
    setShowInstallModal,
  } = useSeismo();

  const navItems = [
    { path: '/', label: '3D Radar', icon: Radio },
    { path: '/simulasi', label: 'Simulasi', icon: Waves },
    { path: '/katalog', label: 'Data & Arsip', icon: Database },
    { path: '/berita', label: 'Berita & Mitigasi', icon: Newspaper },
  ];

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 flex justify-center pointer-events-none">
      <div
        className="pointer-events-auto flex items-center gap-1 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-full border shadow-lg shadow-[#1F1D1A]/5 backdrop-blur-md max-w-full overflow-x-auto"
        style={{ backgroundColor: 'rgba(245, 243, 239, 0.94)', borderColor: THEME.border }}
      >
        <button
          onClick={() => setRoute('/')}
          className="flex items-center gap-2 pr-2 sm:pr-3 border-r shrink-0"
          style={{ borderColor: THEME.border }}
        >
          <span
            className="w-7 h-7 rounded-full flex items-center justify-center text-white"
            style={{ backgroundColor: THEME.crimson }}
          >
            <Activity className="w-3.5 h-3.5" />
          </span>
          <span className="text-sm sm:text-base font-bold tracking-tight text-[#1F1D1A] hidden sm:inline" style={SERIF}>
            IndoQuake Live <span className="text-xs font-sans font-medium text-[#6B655D]">– BMKG Monitor</span>
          </span>
        </button>

        <nav className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = route === item.path;
            return (
              <button
                key={item.path}
                onClick={() => setRoute(item.path)}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  active
                    ? 'bg-[#1F1D1A] text-[#F5F3EF] shadow-sm'
                    : 'text-[#6B655D] hover:text-[#1F1D1A] hover:bg-[#EAE5DC]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div
          className="flex items-center gap-1 pl-2 sm:pl-3 border-l shrink-0"
          style={{ borderColor: THEME.border }}
        >
          <span
            className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium"
            style={{
              backgroundColor: isLive ? 'rgba(59,110,140,0.12)' : 'rgba(200,109,45,0.12)',
              color: isLive ? THEME.slateBlue : THEME.terracotta,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: isLive ? THEME.slateBlue : THEME.terracotta }}
            />
            {isLive ? 'LIVE' : 'SIM'} • {countdown}s
          </span>

          <button
            onClick={toggleAlarm}
            className={`p-1.5 sm:px-2.5 sm:py-1 rounded-full border text-xs font-medium flex items-center gap-1 transition-all ${
              alarmEnabled
                ? 'bg-[#C86D2D]/15 border-[#C86D2D]/40 text-[#C86D2D]'
                : 'bg-transparent border-transparent text-[#6B655D] hover:bg-[#EAE5DC]'
            }`}
            title="Alarm Suara Gempa M ≥ 5.0"
          >
            {alarmEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden xl:inline">{alarmEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <button
            onClick={() => pollBMKG(true)}
            className="p-1.5 rounded-full text-[#6B655D] hover:text-[#1F1D1A] hover:bg-[#EAE5DC] transition-all"
            title="Perbarui Data BMKG"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setShowInstallModal(true)}
            className="p-1.5 rounded-full text-[#6B655D] hover:text-[#C86D2D] hover:bg-[#EAE5DC] transition-all"
            title="Pasang Aplikasi PWA"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}

// ============================================================================
// VIEW 1: `/` (3D RADAR LIVE)
// ============================================================================
function RadarPage() {
  const { m5Quakes, feltQuakes, selectedQuake, setSelectedQuake, openInSimulation } = useSeismo();
  const [mapStyle, setMapStyle] = useState('topo');
  const [listTab, setListTab] = useState('m5');
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [focusTrigger, setFocusTrigger] = useState(0);

  const listData = listTab === 'm5' ? m5Quakes : feltQuakes;
  const active = selectedQuake || m5Quakes[0];

  const handleSelect = (q) => {
    setSelectedQuake(q);
    setFocusTrigger((n) => n + 1);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <SeismoGlobeMap
        quakes={listData}
        selectedQuake={active}
        onSelectQuake={handleSelect}
        mapStyle={mapStyle}
        showTectonic={true}
        focusTrigger={focusTrigger}
      />

      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 p-1 rounded-full border shadow-sm backdrop-blur-md"
        style={{ backgroundColor: 'rgba(250, 248, 245, 0.94)', borderColor: THEME.border }}
      >
        <button
          onClick={() => setMapStyle('topo')}
          className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
            mapStyle === 'topo' ? 'bg-[#1F1D1A] text-[#F5F3EF]' : 'text-[#6B655D] hover:text-[#1F1D1A]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> Topo Editorial
        </button>
        <button
          onClick={() => setMapStyle('satelit')}
          className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
            mapStyle === 'satelit' ? 'bg-[#1F1D1A] text-[#F5F3EF]' : 'text-[#6B655D] hover:text-[#1F1D1A]'
          }`}
        >
          <Compass className="w-3.5 h-3.5" /> Satelit
        </button>
      </div>

      <div className="absolute top-20 left-4 z-20 flex items-start gap-2">
        {leftOpen ? (
          <div
            className="w-[300px] sm:w-[330px] rounded-2xl border shadow-xl shadow-[#1F1D1A]/8 backdrop-blur-md p-4 transition-all"
            style={{ backgroundColor: 'rgba(250, 248, 245, 0.94)', borderColor: THEME.border }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#C93B2B]">
                <span className="w-2 h-2 rounded-full bg-[#C93B2B] animate-pulse" />
                Sorotan Gempa Terkini
              </span>
              <button
                onClick={() => setLeftOpen(false)}
                className="p-1 rounded-lg text-[#6B655D] hover:bg-[#EAE5DC] transition-colors"
                title="Minimize Panel"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            {active && (
              <>
                <div className="flex items-start gap-3">
                  <div
                    className="w-16 h-16 rounded-xl flex flex-col items-center justify-center shrink-0 text-white"
                    style={{
                      backgroundColor:
                        active.Magnitude >= 6.0 ? THEME.crimson : active.Magnitude >= 5.0 ? THEME.terracotta : THEME.slateBlue,
                    }}
                  >
                    <span className="text-[10px] uppercase tracking-wider opacity-85">Mag</span>
                    <span className="text-2xl font-bold font-mono tabular-nums leading-none">{active.Magnitude.toFixed(1)}</span>
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-[#1F1D1A] leading-snug" style={SERIF}>
                      {active.Wilayah}
                    </h2>
                    <p className="text-[11px] font-mono text-[#6B655D] mt-1">
                      {active.Tanggal} • {active.Jam}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t" style={{ borderColor: THEME.border }}>
                  <div className="p-2 rounded-xl bg-[#F5F3EF] border" style={{ borderColor: THEME.border }}>
                    <span className="text-[10px] uppercase tracking-wider text-[#6B655D] block">Kedalaman</span>
                    <span className="text-xs font-mono font-semibold text-[#1F1D1A]">{active.Kedalaman}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#F5F3EF] border" style={{ borderColor: THEME.border }}>
                    <span className="text-[10px] uppercase tracking-wider text-[#6B655D] block">Koordinat</span>
                    <span className="text-xs font-mono font-semibold text-[#1F1D1A]">
                      {active.Lintang}, {active.Bujur}
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#3B6E8C]/10 text-[#3B6E8C] border border-[#3B6E8C]/20">
                  {active.Potensi}
                </div>

                <button
                  onClick={() => openInSimulation(active)}
                  className="mt-3 w-full py-2.5 rounded-xl bg-[#1F1D1A] hover:bg-[#33302B] text-[#F5F3EF] text-xs font-medium flex items-center justify-center gap-2 transition-all"
                >
                  <Waves className="w-3.5 h-3.5" />
                  Simulasikan Gelombang &amp; Arah
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        ) : (
          <button
            onClick={() => setLeftOpen(true)}
            className="px-3 py-2 rounded-full border shadow-md backdrop-blur-md text-xs font-medium text-[#1F1D1A] flex items-center gap-1.5"
            style={{ backgroundColor: 'rgba(250, 248, 245, 0.94)', borderColor: THEME.border }}
          >
            <ChevronRight className="w-4 h-4" />
            Sorotan
          </button>
        )}
      </div>

      <div className="absolute top-20 right-4 z-20 flex items-start gap-2">
        {rightOpen ? (
          <div
            className="hidden sm:flex flex-col w-[340px] max-h-[calc(100vh-140px)] rounded-2xl border shadow-xl shadow-[#1F1D1A]/8 backdrop-blur-md overflow-hidden"
            style={{ backgroundColor: 'rgba(250, 248, 245, 0.94)', borderColor: THEME.border }}
          >
            <div className="p-3.5 border-b flex items-center justify-between" style={{ borderColor: THEME.border }}>
              <h3 className="text-sm font-bold text-[#1F1D1A]" style={SERIF}>
                Daftar Aktivitas BMKG
              </h3>
              <button
                onClick={() => setRightOpen(false)}
                className="p-1 rounded-lg text-[#6B655D] hover:bg-[#EAE5DC] transition-colors"
                title="Minimize Sidebar"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex p-2 gap-1 border-b bg-[#F5F3EF]/70" style={{ borderColor: THEME.border }}>
              <button
                onClick={() => setListTab('m5')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  listTab === 'm5' ? 'bg-[#1F1D1A] text-[#F5F3EF]' : 'text-[#6B655D] hover:bg-[#EAE5DC]'
                }`}
              >
                Gempa M 5.0+ ({m5Quakes.length})
              </button>
              <button
                onClick={() => setListTab('dirasakan')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  listTab === 'dirasakan' ? 'bg-[#1F1D1A] text-[#F5F3EF]' : 'text-[#6B655D] hover:bg-[#EAE5DC]'
                }`}
              >
                Dirasakan ({feltQuakes.length})
              </button>
            </div>

            <div className="overflow-y-auto p-2.5 space-y-2">
              {listData.map((q) => {
                const isSel = active?.id === q.id;
                return (
                  <button
                    key={q.id}
                    onClick={() => handleSelect(q)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5 ${
                      isSel ? 'bg-[#F5F3EF] border-[#C86D2D]' : 'bg-white/60 border-[#D6D1C7]/70 hover:bg-[#F5F3EF]'
                    }`}
                  >
                    <span
                      className="w-11 h-11 rounded-lg flex items-center justify-center font-mono text-sm font-bold text-white shrink-0"
                      style={{
                        backgroundColor:
                          q.Magnitude >= 6.0 ? THEME.crimson : q.Magnitude >= 5.0 ? THEME.terracotta : THEME.slateBlue,
                      }}
                    >
                      {q.Magnitude.toFixed(1)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#1F1D1A] line-clamp-2 leading-snug">{q.Wilayah}</p>
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#6B655D] mt-1">
                        <span>{q.Jam}</span>
                        <span>{q.Kedalaman}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <button
            onClick={() => setRightOpen(true)}
            className="px-3 py-2 rounded-full border shadow-md backdrop-blur-md text-xs font-medium text-[#1F1D1A] flex items-center gap-1.5"
            style={{ backgroundColor: 'rgba(250, 248, 245, 0.94)', borderColor: THEME.border }}
          >
            <ChevronLeft className="w-4 h-4" />
            Daftar Gempa
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// VIEW 2: `/simulasi` (WAVE SIMULATION & SPATIAL STRESS MODEL)
// ============================================================================
function SimulationPage() {
  const { allQuakes, selectedQuake, setSelectedQuake, showToast } = useSeismo();
  const active = selectedQuake || allQuakes[0];

  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(25);
  const [showTectonic, setShowTectonic] = useState(true);
  const [showAftershock, setShowAftershock] = useState(true);
  const [userLoc, setUserLoc] = useState(PRESET_CITIES[0]);
  const [focusTrigger, setFocusTrigger] = useState(1);

  const vectorModel = useMemo(() => computeSeismicVectorModel(active, allQuakes), [active, allQuakes]);

  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => {
      setElapsedSec((prev) => (prev >= 180 ? 0 : prev + 1));
    }, 120);
    return () => clearInterval(t);
  }, [isPlaying]);

  const pRadiusKm = elapsedSec * 6.0;
  const sRadiusKm = elapsedSec * 3.5;

  const userDistKm = useMemo(
    () => haversineKm(active.lat, active.lon, userLoc.lat, userLoc.lon),
    [active, userLoc]
  );
  const pArrivalSec = userDistKm / 6.0;
  const sArrivalSec = userDistKm / 3.5;

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation tidak tersedia, gunakan pilihan kota.', 'info');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLoc({
          name: 'Lokasi GPS Anda',
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
        showToast('Jarak dihitung dari lokasi GPS Anda', 'success');
      },
      () => {
        showToast('Akses lokasi ditolak, menggunakan Malang sebagai contoh.', 'info');
      }
    );
  };

  return (
    <div className="min-h-screen pt-20 pb-8 px-4 max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-5">
      <div className="flex-1 min-h-[460px] lg:h-[calc(100vh-110px)] rounded-3xl overflow-hidden border shadow-sm relative" style={{ borderColor: THEME.border }}>
        <SeismoGlobeMap
          quakes={allQuakes}
          selectedQuake={active}
          onSelectQuake={(q) => {
            setSelectedQuake(q);
            setElapsedSec(0);
            setFocusTrigger((n) => n + 1);
          }}
          mapStyle="topo"
          showTectonic={showTectonic}
          showAftershock={showAftershock}
          waveRadiusKm={{ p: pRadiusKm, s: sRadiusKm }}
          vectorModel={vectorModel}
          focusTrigger={focusTrigger}
        />

        <div
          className="absolute top-4 left-4 z-20 px-4 py-2.5 rounded-2xl border backdrop-blur-md flex items-center gap-4 shadow-sm"
          style={{ backgroundColor: 'rgba(250, 248, 245, 0.94)', borderColor: THEME.border }}
        >
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6B655D] block">Waktu Simulasi</span>
            <span className="text-lg font-mono font-bold tabular-nums text-[#1F1D1A]">{elapsedSec} dtk</span>
          </div>
          <div className="h-7 w-px" style={{ backgroundColor: THEME.border }} />
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#3B6E8C] block">P-Wave (~6 km/s)</span>
            <span className="text-sm font-mono font-semibold tabular-nums text-[#3B6E8C]">{pRadiusKm.toFixed(0)} km</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#C86D2D] block">S-Wave (~3.5 km/s)</span>
            <span className="text-sm font-mono font-semibold tabular-nums text-[#C86D2D]">{sRadiusKm.toFixed(0)} km</span>
          </div>
        </div>
      </div>

      <aside className="w-full lg:w-[400px] space-y-4 overflow-y-auto lg:h-[calc(100vh-110px)] pr-1">
        <div className="p-5 rounded-3xl border shadow-sm" style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}>
          <span className="text-[11px] uppercase tracking-widest font-semibold text-[#C86D2D]">
            Analisis Gelombang Seismik
          </span>
          <h1 className="text-xl font-bold text-[#1F1D1A] mt-1 leading-snug" style={SERIF}>
            {active.Wilayah}
          </h1>
          <p className="text-xs font-mono text-[#6B655D] mt-1">
            M {active.Magnitude.toFixed(1)} • Kedalaman {active.Kedalaman} • {active.Lintang}, {active.Bujur}
          </p>

          <div className="flex items-center gap-2 mt-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex-1 py-2.5 rounded-xl bg-[#1F1D1A] text-[#F5F3EF] text-xs font-medium flex items-center justify-center gap-2 hover:bg-[#33302B] transition-all"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? 'Jeda Rambatan' : 'Putar Rambatan'}
            </button>
            <button
              onClick={() => setElapsedSec(0)}
              className="px-4 py-2.5 rounded-xl border text-xs font-medium text-[#1F1D1A] hover:bg-[#EAE5DC] flex items-center gap-1.5 transition-all"
              style={{ borderColor: THEME.border }}
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setShowTectonic(!showTectonic)}
              className={`flex-1 py-2 rounded-xl border text-[11px] font-medium transition-all ${
                showTectonic ? 'bg-[#C93B2B]/10 border-[#C93B2B]/40 text-[#C93B2B]' : 'border-[#D6D1C7] text-[#6B655D]'
              }`}
            >
              Garis Lempeng
            </button>
            <button
              onClick={() => setShowAftershock(!showAftershock)}
              className={`flex-1 py-2 rounded-xl border text-[11px] font-medium transition-all ${
                showAftershock ? 'bg-[#C86D2D]/10 border-[#C86D2D]/40 text-[#C86D2D]' : 'border-[#D6D1C7] text-[#6B655D]'
              }`}
            >
              Envelope Susulan
            </button>
          </div>
        </div>

        <div className="p-5 rounded-3xl border shadow-sm" style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-[#1F1D1A]" style={SERIF}>
              Kalkulator Jarak &amp; Tiba
            </h2>
            <button
              onClick={handleGeolocate}
              className="text-[11px] font-medium text-[#3B6E8C] hover:underline flex items-center gap-1"
            >
              <Navigation className="w-3 h-3" /> Cek GPS Saya
            </button>
          </div>

          <select
            value={userLoc.name}
            onChange={(e) => {
              const found = PRESET_CITIES.find((c) => c.name === e.target.value);
              if (found) setUserLoc(found);
            }}
            className="w-full px-3 py-2 rounded-xl border bg-[#F5F3EF] text-xs font-medium text-[#1F1D1A] outline-none"
            style={{ borderColor: THEME.border }}
          >
            {userLoc.name === 'Lokasi GPS Anda' && <option value="Lokasi GPS Anda">Lokasi GPS Anda</option>}
            {PRESET_CITIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-3 gap-2 mt-3">
            <div className="p-2.5 rounded-xl bg-[#F5F3EF] border text-center" style={{ borderColor: THEME.border }}>
              <span className="text-[10px] text-[#6B655D] block">Jarak</span>
              <span className="text-sm font-mono font-bold text-[#1F1D1A]">{userDistKm.toFixed(0)} km</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#3B6E8C]/10 border border-[#3B6E8C]/25 text-center">
              <span className="text-[10px] text-[#3B6E8C] block">Tiba P-Wave</span>
              <span className="text-sm font-mono font-bold text-[#3B6E8C]">{pArrivalSec.toFixed(1)} dtk</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#C86D2D]/10 border border-[#C86D2D]/25 text-center">
              <span className="text-[10px] text-[#C86D2D] block">Tiba S-Wave</span>
              <span className="text-sm font-mono font-bold text-[#C86D2D]">{sArrivalSec.toFixed(1)} dtk</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-3xl border shadow-sm" style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}>
          <h2 className="text-base font-bold text-[#1F1D1A] mb-3" style={SERIF}>
            Model Pendekatan Arah &amp; Tegangan
          </h2>
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: THEME.border }}>
              <span className="text-[#6B655D]">Panjang Patahan (Wells &amp; Coppersmith)</span>
              <span className="font-mono font-bold text-[#1F1D1A]">{vectorModel.faultLengthKm.toFixed(1)} km</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: THEME.border }}>
              <span className="text-[#6B655D]">Orientasi Arah Dominan (Azimuth)</span>
              <span className="font-semibold text-[#C86D2D]">{vectorModel.orientationLabel}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: THEME.border }}>
              <span className="text-[#6B655D]">Susulan Maks. (Hukum Bath)</span>
              <span className="font-mono font-bold text-[#1F1D1A]">M {vectorModel.maxAftershockMag.toFixed(1)}</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-[#6B655D]">Sudut Bearing Terhitung</span>
              <span className="font-mono text-[#1F1D1A]">{vectorModel.azimuthDeg.toFixed(0)}°</span>
            </div>
          </div>

          <div className="mt-4 p-3.5 rounded-2xl bg-[#F5F3EF] border border-[#C86D2D]/40 text-[11px] leading-relaxed text-[#6B655D]">
            <div className="flex items-center gap-1.5 font-semibold text-[#C86D2D] mb-1">
              <Info className="w-3.5 h-3.5" /> Label Edukatif
            </div>
            <em>
              Model Pendekatan Spasial (Hukum Bath &amp; Orientasi Patahan): Menunjukkan arah kecenderungan konsentrasi
              tegangan tektonik dan estimasi rambatan fisik gelombang, bukan kepastian waktu kejadian gempa.
            </em>
          </div>
        </div>
      </aside>
    </div>
  );
}

// ============================================================================
// VIEW 3: `/katalog` (ARCHIVE & REGIONAL STATISTICS)
// ============================================================================
function CatalogPage() {
  const { allQuakes, openInSimulation, showToast } = useSeismo();
  const [query, setQuery] = useState('');
  const [magFilter, setMagFilter] = useState('all');

  const stats = useMemo(() => {
    const strongest = allQuakes.reduce((a, b) => (a.Magnitude > b.Magnitude ? a : b), allQuakes[0]);
    const avgDepth = allQuakes.reduce((sum, q) => sum + (q.depthNum || 20), 0) / Math.max(1, allQuakes.length);
    return { strongest, avgDepth, total: allQuakes.length };
  }, [allQuakes]);

  const filtered = useMemo(() => {
    return allQuakes.filter((q) => {
      const matchText =
        q.Wilayah.toLowerCase().includes(query.toLowerCase()) ||
        (q.Provinsi || '').toLowerCase().includes(query.toLowerCase());
      const matchMag =
        magFilter === 'all' ||
        (magFilter === 'lt5' && q.Magnitude < 5.0) ||
        (magFilter === '5to59' && q.Magnitude >= 5.0 && q.Magnitude < 6.0) ||
        (magFilter === 'ge6' && q.Magnitude >= 6.0);
      return matchText && matchMag;
    });
  }, [allQuakes, query, magFilter]);

  const handleShare = async (q) => {
    const text = `Info Gempa BMKG (IndoQuake Live - BMKG Monitor)\nMagnitudo: M ${q.Magnitude.toFixed(1)}\nWaktu: ${q.Tanggal}, ${q.Jam}\nLokasi: ${q.Wilayah}\nKedalaman: ${q.Kedalaman}\nPotensi: ${q.Potensi}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `Gempa M ${q.Magnitude}`, text });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        showToast('Info gempa disalin ke clipboard', 'success');
      } else {
        showToast('Info gempa siap dibagikan', 'info');
      }
    } catch {
      showToast('Info gempa siap dibagikan', 'info');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <span className="text-[11px] uppercase tracking-widest font-semibold text-[#C86D2D]">Data &amp; Arsip</span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1F1D1A] mt-1" style={SERIF}>
          Katalog Gempa Indonesia
        </h1>
        <p className="text-sm text-[#6B655D] mt-2">
          Arsip terpadu gempa signifikan M 5.0+ dan gempa yang dirasakan masyarakat dari pemantauan BMKG.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="p-5 rounded-3xl border" style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}>
          <span className="text-xs uppercase tracking-wider text-[#6B655D]">Gempa Terkuat</span>
          <p className="text-3xl font-mono font-bold text-[#C93B2B] mt-2">
            M {stats.strongest?.Magnitude.toFixed(1)}
          </p>
          <p className="text-xs text-[#6B655D] mt-1 truncate">{stats.strongest?.Wilayah}</p>
        </div>
        <div className="p-5 rounded-3xl border" style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}>
          <span className="text-xs uppercase tracking-wider text-[#6B655D]">Rata-rata Kedalaman</span>
          <p className="text-3xl font-mono font-bold text-[#1F1D1A] mt-2">{stats.avgDepth.toFixed(0)} km</p>
          <p className="text-xs text-[#6B655D] mt-1">Dominan kategori dangkal</p>
        </div>
        <div className="p-5 rounded-3xl border" style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}>
          <span className="text-xs uppercase tracking-wider text-[#6B655D]">Total Gempa Tercatat</span>
          <p className="text-3xl font-mono font-bold text-[#3B6E8C] mt-2">{stats.total}</p>
          <p className="text-xs text-[#6B655D] mt-1">M 5.0+ &amp; Dirasakan</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#6B655D] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari provinsi, kota, atau wilayah..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border bg-[#FAF8F5] text-sm text-[#1F1D1A] outline-none"
            style={{ borderColor: THEME.border }}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'lt5', label: 'M < 5.0' },
            { id: '5to59', label: 'M 5.0 – 5.9' },
            { id: 'ge6', label: 'M ≥ 6.0' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setMagFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                magFilter === f.id
                  ? 'bg-[#1F1D1A] text-[#F5F3EF] border-[#1F1D1A]'
                  : 'bg-[#FAF8F5] text-[#6B655D] border-[#D6D1C7] hover:text-[#1F1D1A]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((q) => (
          <div
            key={q.id}
            className="p-5 rounded-3xl border flex flex-col justify-between gap-4 hover:border-[#C86D2D]/60 transition-all"
            style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0 text-white"
                style={{
                  backgroundColor:
                    q.Magnitude >= 6.0 ? THEME.crimson : q.Magnitude >= 5.0 ? THEME.terracotta : THEME.slateBlue,
                }}
              >
                <span className="text-[9px] uppercase opacity-80">Mag</span>
                <span className="text-xl font-mono font-bold leading-none">{q.Magnitude.toFixed(1)}</span>
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#1F1D1A] leading-snug" style={SERIF}>
                  {q.Wilayah}
                </h3>
                <p className="text-xs font-mono text-[#6B655D] mt-1">
                  {q.Tanggal} • {q.Jam} • {q.Kedalaman}
                </p>
                {q.Dirasakan && <p className="text-xs text-[#3B6E8C] mt-1.5">{q.Dirasakan}</p>}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t" style={{ borderColor: THEME.border }}>
              <button
                onClick={() => openInSimulation(q)}
                className="flex-1 py-2 rounded-xl bg-[#1F1D1A] text-[#F5F3EF] text-xs font-medium hover:bg-[#33302B] flex items-center justify-center gap-1.5 transition-all"
              >
                <Waves className="w-3.5 h-3.5" /> Simulasikan
              </button>
              <button
                onClick={() => handleShare(q)}
                className="px-4 py-2 rounded-xl border text-xs font-medium text-[#1F1D1A] hover:bg-[#EAE5DC] flex items-center gap-1.5 transition-all"
                style={{ borderColor: THEME.border }}
              >
                <Share2 className="w-3.5 h-3.5" /> Bagikan Info
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// VIEW 4: `/berita` (REGIONAL NEWS, MMI SCALE & MITIGATION)
// ============================================================================
function NewsMitigationPage() {
  const [regionFilter, setRegionFilter] = useState('Semua Wilayah');
  const regions = ['Semua Wilayah', 'Jawa Timur', 'Maluku', 'Sumatra', 'Bali & Nusa Tenggara', 'Sulawesi'];

  const filteredNews =
    regionFilter === 'Semua Wilayah' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((n) => n.region === regionFilter);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <span className="text-[11px] uppercase tracking-widest font-semibold text-[#C86D2D]">
          Berita &amp; Mitigasi
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1F1D1A] mt-1" style={SERIF}>
          Berita Terkini Seputar Gempa Indonesia
        </h1>
        <p className="text-sm text-[#6B655D] mt-2">
          Rangkuman berita regional (referensi Google News RSS Indonesia) serta panduan visual Skala MMI dan mitigasi darurat.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {regions.map((r) => (
          <button
            key={r}
            onClick={() => setRegionFilter(r)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
              regionFilter === r
                ? 'bg-[#1F1D1A] text-[#F5F3EF] border-[#1F1D1A]'
                : 'bg-[#FAF8F5] text-[#6B655D] border-[#D6D1C7] hover:text-[#1F1D1A]'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {filteredNews.map((item) => (
          <article
            key={item.id}
            className="p-5 rounded-3xl border flex flex-col justify-between gap-3"
            style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-[#6B655D] mb-2">
                <span className="font-semibold text-[#C86D2D]">{item.region}</span>
                <span>{item.time}</span>
              </div>
              <h2 className="text-base font-bold text-[#1F1D1A] leading-snug" style={SERIF}>
                {item.title}
              </h2>
              <p className="text-xs text-[#6B655D] leading-relaxed mt-2">{item.excerpt}</p>
            </div>
            <div className="pt-3 border-t flex items-center justify-between text-[11px] text-[#6B655D]" style={{ borderColor: THEME.border }}>
              <span>{item.source}</span>
              <span className="font-medium text-[#1F1D1A]">RSS Indonesia</span>
            </div>
          </article>
        ))}
      </div>

      <section className="mb-12 p-6 rounded-3xl border" style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}>
        <h2 className="text-2xl font-bold text-[#1F1D1A] mb-2" style={SERIF}>
          Referensi Visual Skala MMI (I – XII)
        </h2>
        <p className="text-xs text-[#6B655D] mb-5">
          Modified Mercalli Intensity mengukur dampak getaran gempa berdasarkan apa yang dirasakan manusia dan kerusakan bangunan.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {MMI_SCALE.map((m) => (
            <div key={m.roman} className="p-3.5 rounded-2xl border flex items-start gap-3 bg-[#F5F3EF]" style={{ borderColor: THEME.border }}>
              <span
                className="w-11 h-11 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0"
                style={{ backgroundColor: m.color, color: m.text }}
              >
                {m.roman}
              </span>
              <div>
                <h4 className="text-xs font-bold text-[#1F1D1A]">{m.label}</h4>
                <p className="text-[11px] text-[#6B655D] mt-0.5 leading-snug">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: 'Sebelum Gempa',
            accent: THEME.slateBlue,
            steps: [
              'Siapkan Tas Siaga Bencana (air, senter, P3K, dokumen penting).',
              'Pastikan lemari tinggi dan benda berat tertambat kuat ke dinding.',
              'Kenali jalur evakuasi dan titik kumpul aman di sekitar rumah.',
            ],
          },
          {
            title: 'Saat Gempa',
            accent: THEME.terracotta,
            steps: [
              'Tetap tenang; terapkan Drop, Cover, and Hold On di bawah meja kokoh.',
              'Jauhi kaca, lemari tinggi, dan dinding luar yang berpotensi runtuh.',
              'Jangan gunakan lift; jika di luar, menjauh dari tiang dan bangunan.',
            ],
          },
          {
            title: 'Sesudah Gempa',
            accent: THEME.crimson,
            steps: [
              'Waspadai gempa susulan dan periksa bau gas atau kebocoran listrik.',
              'Dengarkan informasi resmi BMKG & BPBD sebelum kembali ke dalam ruangan.',
              'Jika di pesisir dan gempa terasa kuat, segera menuju tempat lebih tinggi.',
            ],
          },
        ].map((col) => (
          <div
            key={col.title}
            className="p-6 rounded-3xl border"
            style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}
          >
            <span className="w-8 h-1 rounded-full block mb-3" style={{ backgroundColor: col.accent }} />
            <h3 className="text-lg font-bold text-[#1F1D1A] mb-3" style={SERIF}>
              {col.title}
            </h3>
            <ul className="space-y-2.5 text-xs text-[#6B655D] leading-relaxed">
              {col.steps.map((s, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: col.accent }} />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}

// ============================================================================
// PWA INSTALL PROMPT MODAL
// ============================================================================
function InstallPromptModal() {
  const { showInstallModal, setShowInstallModal, showToast } = useSeismo();
  if (!showInstallModal) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#1F1D1A]/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className="w-full max-w-md rounded-3xl border p-6 shadow-2xl relative"
        style={{ backgroundColor: THEME.surface, borderColor: THEME.border }}
      >
        <button
          onClick={() => setShowInstallModal(false)}
          className="absolute top-4 right-4 p-1.5 rounded-full text-[#6B655D] hover:bg-[#EAE5DC]"
        >
          <X className="w-4 h-4" />
        </button>

        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-4"
          style={{ backgroundColor: THEME.crimson }}
        >
          <Activity className="w-6 h-6" />
        </div>

        <h3 className="text-xl font-bold text-[#1F1D1A]" style={SERIF}>
          Pasang IndoQuake Live - BMKG Monitor
        </h3>
        <p className="text-xs text-[#6B655D] mt-2 leading-relaxed">
          Akses radar gempa real-time BMKG, simulasi gelombang P/S, dan alarm suara langsung dari layar utama seperti aplikasi native.
        </p>

        <div className="flex gap-2 mt-5">
          <button
            onClick={() => {
              setShowInstallModal(false);
              showToast('Siap dipasang! Gunakan menu "Add to Home Screen" di browser.', 'success');
            }}
            className="flex-1 py-2.5 rounded-xl bg-[#1F1D1A] text-[#F5F3EF] text-xs font-medium hover:bg-[#33302B] flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Pasang Sekarang
          </button>
          <button
            onClick={() => setShowInstallModal(false)}
            className="px-4 py-2.5 rounded-xl border text-xs font-medium text-[#6B655D] hover:bg-[#EAE5DC]"
            style={{ borderColor: THEME.border }}
          >
            Nanti Saja
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// APP SHELL & ROUTER
// ============================================================================
function AppShell() {
  const { route, toast } = useSeismo();

  const renderPage = () => {
    switch (route) {
      case '/simulasi':
        return <SimulationPage />;
      case '/katalog':
        return <CatalogPage />;
      case '/berita':
        return <NewsMitigationPage />;
      default:
        return <RadarPage />;
    }
  };

  return (
    <div className="min-h-screen text-[#1F1D1A]" style={{ backgroundColor: THEME.bg }}>
      <FloatingNavDock />
      <main>{renderPage()}</main>
      <InstallPromptModal />

      {toast && (
        <div
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[120] px-4 py-2.5 rounded-full border shadow-lg text-xs font-medium backdrop-blur-md"
          style={{ backgroundColor: 'rgba(31, 29, 26, 0.94)', color: '#F5F3EF', borderColor: THEME.border }}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <SeismoProvider>
      <AppShell />
    </SeismoProvider>
  );
}