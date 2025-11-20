# 🚀 Kurulum Talimatları

## 📋 Ön Gereksinimler

### macOS için (iOS ve Android):
- Node.js 18 veya üzeri
- Xcode 14+ (iOS için)
- CocoaPods (iOS için)
- Android Studio (Android için)
- JDK 11 veya üzeri

### Kurulum Kontrolleri:

```bash
# Node.js kontrolü
node --version  # v18.0.0+

# npm kontrolü
npm --version

# CocoaPods kontrolü (macOS)
pod --version

# Java kontrolü
java -version  # 11+
```

## 🔧 Adım Adım Kurulum

### 1. Bağımlılıkları Yükleyin

```bash
# Proje dizinine gidin
cd dinasour

# Node modüllerini yükleyin
npm install

# veya yarn kullanıyorsanız
yarn install
```

### 2. iOS Kurulumu (Sadece macOS)

```bash
# iOS bağımlılıklarını yükleyin
cd ios
pod install
cd ..
```

### 3. Android Kurulumu

Android Studio'yu açın ve şu yolu açın:
```
dinasour/android
```

Gradle sync otomatik olarak çalışacaktır. Eğer çalışmazsa:
- File > Sync Project with Gradle Files

## ▶️ Uygulamayı Çalıştırma

### Metro Bundler'ı Başlatın

Yeni bir terminal penceresi açın:

```bash
npm start
# veya
yarn start
```

Metro bundler çalışır halde bırakın.

### iOS'ta Çalıştırma

Yeni bir terminal penceresi açın:

```bash
npm run ios
# veya belirli bir simulator için
npm run ios -- --simulator="iPhone 15 Pro"
```

### Android'de Çalıştırma

Android emulator'u başlatın veya fiziksel cihazı bağlayın.

Yeni bir terminal penceresi açın:

```bash
npm run android
```

## 🐛 Yaygın Sorunlar ve Çözümleri

### Problem: "Command not found: pod"

**Çözüm:**
```bash
sudo gem install cocoapods
```

### Problem: Metro bundler hatası

**Çözüm:**
```bash
# Cache'i temizleyin
npm start -- --reset-cache
```

### Problem: iOS Build hatası

**Çözüm:**
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Problem: Android Build hatası

**Çözüm:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Problem: "Unable to resolve module"

**Çözüm:**
```bash
# Node modules'i temizleyip yeniden yükleyin
rm -rf node_modules
npm install

# Cache'i temizleyin
npm start -- --reset-cache
```

## 🎮 Oyun Özellikleri

Oyun başarıyla çalıştığında:

- ✅ Ekrana dokunarak dinozor düşürebilirsiniz
- ✅ Aynı seviye dinozorlar birleşir
- ✅ 10 farklı dinozor seviyesi vardır
- ✅ En yüksek skorunuz kaydedilir
- ✅ Pause/Resume özelliği vardır

## 📱 Test Edilen Ortamlar

- ✅ iOS 14+ (Simulator ve Real Device)
- ✅ Android 8.0+ (Emulator ve Real Device)
- ✅ React Native 0.73
- ✅ Node.js 18+

## 💡 Geliştirme İpuçları

### Debug Modu

```bash
# iOS için debug menu
- Simulator'de Cmd+D
- Cihazda shake

# Android için debug menu
- Emulator'de Cmd+M (macOS) veya Ctrl+M (Windows/Linux)
- Cihazda shake
```

### Hot Reload

Kod değişiklikleriniz otomatik olarak uygulamaya yansıyacaktır.
Eğer yansımazsa Debug Menu'den "Reload" seçeneğini kullanın.

### Performans İzleme

Debug menüden "Show Perf Monitor" seçeneğini aktif edin.

## 🆘 Yardım

Sorun yaşıyorsanız:

1. README.md dosyasını kontrol edin
2. Node modules ve cache'i temizleyin
3. Metro bundler'ı restart edin
4. Uygulamayı rebuild edin

## 🎉 Başarılı Kurulum!

Oyununuz çalışıyorsa başarıyla kurulum yaptınız! 🦖

Eğlenceli oyunlar!

