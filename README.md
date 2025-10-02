# Uçak Bileti Arama Uygulaması ✈️

Bu uygulama sayesinde gitmek istediğiniz bölge girildiğinde bu bölgeye giden en uygun fiyatlı uçak bileti gösterilecektir.

## Özellikler

- 🔍 Kalkış ve varış noktası seçimi
- 📅 Tarih seçimi ile uçuş arama
- 💰 Fiyat, saat ve havayolu bilgileri ile uçuşları listeleme
- 📱 Responsive tasarım (mobil ve masaüstü uyumlu)
- 🎨 Tailwind CSS ile modern arayüz
- 📋 Detaylı uçuş bilgisi için modal pencere
- ✅ Jest/Vitest ile test edilmiş bileşenler

## Teknolojiler

- React 19
- Vite
- Tailwind CSS
- Vitest (Testing)
- React Testing Library

## Kurulum

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm veya yarn

### Adımlar

1. Projeyi klonlayın:
```bash
git clone https://github.com/VVuslat/u-u-_frontend.git
cd u-u-_frontend
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Tarayıcınızda açın:
```
http://localhost:5173
```

## Kullanım

1. **Nereden**: Kalkış şehrini veya havalimanı kodunu girin (örn: İstanbul, IST)
2. **Nereye**: Varış şehrini veya havalimanı kodunu girin (örn: Ankara, ESB)
3. **Tarih**: Uçuş tarihini seçin
4. **Ara** butonuna tıklayın
5. Sonuçlar fiyata göre sıralanmış şekilde gösterilecektir
6. Uçuş detaylarını görmek için **Detaylar** butonuna tıklayın

## Test

Testleri çalıştırmak için:

```bash
npm test
```

Test izleme modunda çalıştırmak için:

```bash
npm run test:watch
```

### Test Kapsamı

- SearchForm bileşeni testleri
- FlightCard bileşeni testleri
- Mock API servisi testleri

## Build

Production build oluşturmak için:

```bash
npm run build
```

Build dosyaları `dist` klasöründe oluşturulacaktır.

Build'i önizlemek için:

```bash
npm run preview
```

## Proje Yapısı

```
src/
├── components/          # React bileşenleri
│   ├── SearchForm.jsx   # Arama formu
│   ├── FlightCard.jsx   # Uçuş kartı
│   └── FlightDetails.jsx # Detay modal
├── services/            # API servisleri
│   └── flightApi.js     # Mock API
├── types/               # Tip tanımları
│   └── flight.js        # Flight interface
├── test/                # Test dosyaları
│   ├── setup.js
│   ├── SearchForm.test.jsx
│   ├── FlightCard.test.jsx
│   └── flightApi.test.js
├── App.jsx              # Ana uygulama
├── main.jsx             # Entry point
└── index.css            # Global stiller
```

## Lisans

ISC
