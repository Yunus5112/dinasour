# 📱 Fiziksel Cihazda Test Etme Rehberi

## 📋 Ön Hazırlık

### Telefonunuz hangi platform?

- **iPhone** → iOS Kurulum bölümüne gidin
- **Android** → Android Kurulum bölümüne gidin

---

## 🍎 iOS Cihazda Test (iPhone)

### Adım 1: Gereksinimler
- ✅ macOS bilgisayar
- ✅ Lightning/USB-C kablosu
- ✅ Xcode yüklü (App Store'dan)
- ✅ Apple ID

### Adım 2: iPhone'u Hazırlayın

1. **Geliştirici Modunu Aktif Edin** (iOS 16+)
   ```
   Ayarlar → Gizlilik ve Güvenlik → Geliştirici Modu → Aç
   ```
   Telefon yeniden başlayacaktır.

2. **Bilgisayara Güven Verin**
   - iPhone'u bağlayın
   - iPhone'da "Bu Bilgisayara Güven?" → **Güven**
   - Şifrenizi girin

### Adım 3: Xcode ile Cihaz Ayarları

1. **Xcode'u açın**:
   ```bash
   cd /Users/mac/Desktop/cv/dinasour/ios
   open DinosaurGame.xcworkspace
   ```
   
   Eğer `.xcworkspace` yoksa önce pod install yapın:
   ```bash
   cd /Users/mac/Desktop/cv/dinasour/ios
   pod install
   open DinosaurGame.xcworkspace
   ```

2. **Signing & Capabilities**:
   - Sol panelde projeyi seçin (mavi DinosaurGame ikonu)
   - Target'i seçin: DinosaurGame
   - "Signing & Capabilities" tab'ine gidin
   - "Automatically manage signing" ✅ işaretleyin
   - **Team** dropdown'dan Apple ID'nizi seçin
   
   Apple ID yoksa:
   - "Add Account" → Apple ID'nizi girin
   - Ücretsiz Apple ID yeterli (Developer hesabı gerekmez)

3. **Cihazı Seçin**:
   - Üstteki toolbar'da cihaz seçici var
   - iPhone'unuzun adını seçin (örn: "İsmail'in iPhone")

### Adım 4: Uygulamayı Çalıştırın

**Yöntem 1: Xcode'dan**
```bash
# Xcode'da Cmd+R veya Play butonuna basın
```

**Yöntem 2: Terminal'den**
```bash
cd /Users/mac/Desktop/cv/dinasour
npm run ios -- --device "iPhone'unuzun Adı"
```

### Adım 5: iPhone'da Güven Verin

İlk kez çalıştırdığınızda:
```
Ayarlar → Genel → VPN ve Cihaz Yönetimi
→ Apple ID'nizi görün → Güven
```

### ✅ Başarılı!
Oyun iPhone'unuzda açılacak!

---

## 🤖 Android Cihazda Test

### Adım 1: Telefonu Geliştirici Moduna Alın

1. **Geliştirici Seçeneklerini Aktif Edin**:
   ```
   Ayarlar → Telefon Hakkında → Yapı Numarası
   → 7 kez üst üste dokunun
   ```
   "Geliştirici oldunuz!" mesajı çıkacak

2. **USB Hata Ayıklamayı Açın**:
   ```
   Ayarlar → Geliştirici Seçenekleri
   → USB Hata Ayıklama → Aç ✅
   ```

3. **USB'yi Dosya Transferi Moduna Alın**:
   - Telefonu bilgisayara bağlayın
   - Bildirim gelecek: "USB şarj oluyor"
   - Dokunun → **Dosya aktarımı / Android Auto** seçin

4. **Bilgisayarı Yetkilendirin**:
   - Telefonda popup: "USB hata ayıklamasına izin ver?"
   - **İzin Ver** ✅
   - "Her zaman izin ver" ✅ (opsiyonel)

### Adım 2: Cihazın Bağlı Olduğunu Doğrulayın

```bash
# Android SDK platform-tools kurulu mu kontrol edin
adb devices
```

**Çıktı şöyle olmalı:**
```
List of devices attached
ABC123XYZ    device
```

**Eğer "command not found: adb" hatası alırsanız:**

Android Studio'yu açın:
```
Tools → SDK Manager → SDK Tools
→ Android SDK Platform-Tools ✅
```

Veya PATH'e ekleyin:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
```

### Adım 3: Metro Bundler'ı Başlatın

Yeni bir terminal penceresi:
```bash
cd /Users/mac/Desktop/cv/dinasour
npm start
```

Metro'yu açık bırakın.

### Adım 4: Uygulamayı Cihaza Yükleyin

Başka bir terminal penceresi:
```bash
cd /Users/mac/Desktop/cv/dinasour
npm run android
```

### ✅ Başarılı!
Oyun Android telefonunuzda açılacak!

---

## 🚨 Yaygın Sorunlar ve Çözümler

### iOS Sorunları

#### ❌ "Could not find an available simulator"
**Çözüm:**
```bash
# Cihaz adını tam olarak belirtin
npm run ios -- --device "iPhone'unuzun Tam Adı"
```

#### ❌ "Signing for DinosaurGame requires a development team"
**Çözüm:**
1. Xcode'u açın
2. Signing & Capabilities'de Team seçin
3. Apple ID ekleyin (ücretsiz)

#### ❌ "Untrusted Developer"
**Çözüm:**
```
iPhone: Ayarlar → Genel → VPN ve Cihaz Yönetimi
→ Geliştirici Uygulaması → Güven
```

#### ❌ "Unable to install"
**Çözüm:**
```bash
# Xcode build cache temizle
cd ios
rm -rf ~/Library/Developer/Xcode/DerivedData
pod deintegrate
pod install
cd ..
```

---

### Android Sorunları

#### ❌ "adb: no devices/emulators found"
**Çözüm:**
1. USB kablosunu değiştirin
2. USB Hata Ayıklama'yı kapat-aç
3. Bilgisayarı yetkilendirin (telefonda popup)
4. `adb kill-server && adb start-server`

#### ❌ "INSTALL_FAILED_INSUFFICIENT_STORAGE"
**Çözüm:**
- Telefonda yer açın (en az 500MB)
- Eski APK'yı silin

#### ❌ "com.android.builder.testing.api.DeviceException"
**Çözüm:**
```bash
# Gradle cache temizle
cd android
./gradlew clean
cd ..
npm run android
```

#### ❌ "Unable to load script from assets"
**Çözüm:**
```bash
# Metro'yu restart edin
npm start -- --reset-cache

# Başka terminalde
npm run android
```

#### ❌ "SDK location not found"
**Çözüm:**
```bash
# android/local.properties oluşturun
echo "sdk.dir=/Users/$(whoami)/Library/Android/sdk" > android/local.properties
```

---

## 🔥 Hot Reload Nasıl Kullanılır

### iOS
- **Reload**: Cihazı sallayın → "Reload"
- **Debug Menu**: Cihazı sallayın

### Android
- **Reload**: Cihazı sallayın → "Reload"
- **Debug Menu**: Cihazı sallayın
- **Veya**: `adb shell input keyevent 82` (cmd+M)

---

## 📊 Performans İzleme

### Debug Menu'den:
1. Cihazı sallayın (veya Cmd+D / Cmd+M)
2. "Show Perf Monitor" → FPS göster
3. "Toggle Inspector" → Element inspect

---

## 🎮 Oyunu Test Edin

Başarılı kurulumdan sonra:

1. ✅ Ekrana dokunun → Dinozor düşmeli
2. ✅ Aynı dinozorları çarpıştırın → Birleşmeli
3. ✅ Skor artmalı
4. ✅ Pause butonu çalışmalı
5. ✅ Kırmızı çizgiyi geçince → Game Over

---

## 💡 Pro İpuçları

### Daha Hızlı Development

**iOS**:
```bash
# Direkt cihaza run
npm run ios -- --device
```

**Android**:
```bash
# Metro cache ile
npm start -- --reset-cache
```

### Wireless Debugging (iOS 17+)

1. iPhone ve Mac aynı Wi-Fi'de
2. Xcode → Window → Devices and Simulators
3. iPhone seçin → "Connect via network" ✅
4. Kablo çıkarabilirsiniz!

### Wireless Debugging (Android 11+)

```bash
# Önce kablo ile
adb tcpip 5555
adb connect PHONE_IP:5555

# Artık kabloyu çıkarabilirsiniz
```

---

## 🆘 Hala Çalışmıyor mu?

### Sıfırdan Başlayın:

**iOS**:
```bash
cd /Users/mac/Desktop/cv/dinasour
rm -rf ios/Pods ios/build
cd ios && pod install && cd ..
npm run ios -- --device
```

**Android**:
```bash
cd /Users/mac/Desktop/cv/dinasour/android
./gradlew clean
cd ..
rm -rf android/app/build
npm run android
```

### Metro'yu Resetleyin:
```bash
watchman watch-del-all
rm -rf node_modules
rm -rf /tmp/metro-*
npm install
npm start -- --reset-cache
```

---

## ✅ Checklist

### iOS
- [ ] Xcode yüklü
- [ ] iPhone kablolu bağlı
- [ ] Geliştirici modu aktif
- [ ] Bilgisayara güvenildi
- [ ] Apple ID signing yapıldı
- [ ] Pod install yapıldı
- [ ] Uygulamaya güvenildi (iPhone ayarlar)

### Android
- [ ] USB Hata Ayıklama açık
- [ ] `adb devices` çalışıyor
- [ ] Telefon "device" olarak görünüyor
- [ ] Bilgisayar yetkilendirildi
- [ ] Metro bundler çalışıyor

---

**Başarılar! Artık cihazınızda oynayabilirsiniz! 🦖📱**

