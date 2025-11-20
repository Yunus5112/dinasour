# 🎮 Oyun Mekaniği Detayları

## 🦖 Dinozor Sistemi

### Seviye Sistemi

Oyunda **10 farklı seviye** dinozor bulunur:

| Lvl | Emoji | İsim | Radius | Renk | Skor |
|-----|-------|------|--------|------|------|
| 1 | 🥚 | Yumurta | 20px | #90EE90 | 1 |
| 2 | 🦎 | Kertenkele | 25px | #98FB98 | 3 |
| 3 | 🦖 | T-Rex | 30px | #00FA9A | 6 |
| 4 | 🦕 | Brachiosaurus | 35px | #00FF7F | 10 |
| 5 | 🐊 | Timsah | 40px | #3CB371 | 15 |
| 6 | 🐉 | Ejder | 45px | #2E8B57 | 21 |
| 7 | 🦂 | Akrep | 50px | #8FBC8F | 28 |
| 8 | 🦗 | Çekirge | 55px | #6B8E23 | 36 |
| 9 | 🐲 | Ejderha | 60px | #556B2F | 45 |
| 10 | 🦴 | Fosil | 65px | #228B22 | 55 |

### Birleşme Kuralları

```
🥚 + 🥚 = 🦎  (+3 puan)
🦎 + 🦎 = 🦖  (+6 puan)
🦖 + 🦖 = 🦕  (+10 puan)
...
🐲 + 🐲 = 🦴  (+55 puan)
🦴 = MAX LEVEL (birleşmez)
```

## 🎲 Spawn Sistemi

### Olasılık Dağılımı

Düşük seviyeler daha sık spawn olur:

```typescript
Seviye 1: %35 şans
Seviye 2: %30 şans
Seviye 3: %20 şans
Seviye 4: %10 şans
Seviye 5: %5 şans
Seviye 6+: Sadece birleşme ile
```

### Spawn Mekaniği

1. Kullanıcı ekrana dokunur
2. Touch pozisyonunda dinozor oluşur (X: touch.x, Y: SPAWN_Y)
3. Dinozor yerçekimi ile düşer
4. 500ms cooldown (hızlı spam engelleme)
5. Sonraki dinozor preview güncellenir

## ⚙️ Fizik Sistemi

### Matter.js Parametreleri

```typescript
Gravity: { x: 0, y: 1 }      // Yerçekimi
Restitution: 0.3              // Zıplama (bounce)
Friction: 0.01                // Sürtünme
FrictionAir: 0.01             // Hava direnci
Density: 0.001                // Yoğunluk
```

### Duvarlar ve Zemin

```
┌─────────────────┐
│                 │  ← Görünmez duvarlar
│   OYUN ALANI    │
│                 │
└─────────────────┘
       ↑
    Zemin (görünmez)
```

### Çarpışma Tespiti

**Collision Detection Flow:**

```
1. Matter.js her frame'de çarpışmaları tespit eder
2. CollisionDetector active pair'leri filtreler
3. Her pair için:
   - İki body de dinozor mu?
   - Aynı seviye mi?
   - Daha önce merge edilmiş mi?
4. Uygun çiftler merge listesine eklenir
5. 100ms delay sonra merge gerçekleşir
```

### Merge Algoritması

```typescript
function merge(dino1, dino2) {
  1. Seviye kontrolü (aynı mı?)
  2. Max level kontrolü (10'dan büyük mü?)
  3. Orta nokta hesapla: (x1+x2)/2, (y1+y2)/2
  4. Eski dinozorları remove et
  5. Yeni dinozor oluştur (level+1)
  6. Momentum transfer (velocity ortalaması)
  7. Skor ekle
  8. Return newDinosaur
}
```

## 🏁 Oyun Sonu Koşulları

### Game Over Durumları

1. **Ölüm Çizgisi Geçildi**:
   - Y pozisyonu < DEATH_LINE (150px)
   - VE velocity.y === 0 (durmuş)
   - 500ms delay ile game over

2. **Oyun Devam Koşulları**:
   - Tüm dinozorlar death line'ın altında
   - VEYA hareket halindeler (düşüyorlar)

### Ölüm Çizgisi

```
════════════════════  ← Kırmızı kesik çizgi (Y: 150px)
     DEATH ZONE
────────────────────
   SPAWN ZONE (Y: 50px)
────────────────────
      SAFE ZONE
```

## 📊 Skor Sistemi

### Skor Hesaplama

```typescript
baseScore = DINOSAUR_LEVELS[newLevel - 1].score

Örnek:
🥚 + 🥚 = 🦎 (+3)
🦎 + 🦎 = 🦖 (+6)
🦖 + 🦖 = 🦕 (+10)

Toplam: 19 puan
```

### Skor Gösterimi

- **1-999**: Direkt göster
- **1,000-999,999**: "1.5K" formatında
- **1,000,000+**: "2.3M" formatında

### Best Score

- AsyncStorage'da saklanır
- Her oyun sonunda güncellenir
- Uygulama kapansa bile kalır

## 🎯 Oyun Stratejileri

### Temel Strateji

1. **Alt köşelere biriktir**: Ortalarda kaos yaratma
2. **Aynı seviyeleri yanyana getir**: Kontrollü birleşme
3. **Büyük dinozorları alta al**: Üstte yer aç
4. **Death line'a dikkat**: Risk alma

### İleri Seviye

1. **Cascading Merges**: Zincirleme birleşmeler
2. **Side Pockets**: Yan bölmelerde küçükleri topla
3. **Center Tower**: Ortada büyükleri yığ
4. **Momentum Control**: Hızlı düşüşleri kullan

## ⏱️ Zaman Sabitleri

```typescript
DROP_COOLDOWN: 500ms      // Bir sonraki drop
MERGE_DELAY: 100ms        // Birleşme gecikmesi
FRAME_RATE: 60 FPS        // Hedef frame rate
PHYSICS_STEP: 16.67ms     // Fizik güncelleme
```

## 🔧 Ayarlanabilir Parametreler

### Zorluk Ayarları (constants.ts)

**Kolay mod için**:
```typescript
DEATH_LINE: 200           // Daha toleranslı
DROP_COOLDOWN: 300        // Daha hızlı drop
GRAVITY: 0.8              // Daha yavaş düşüş
```

**Zor mod için**:
```typescript
DEATH_LINE: 100           // Daha sıkı
DROP_COOLDOWN: 700        // Daha yavaş drop
GRAVITY: 1.2              // Daha hızlı düşüş
```

## 🎨 Görsel Feedback

### Etkileşim Feedback'leri

1. **Drop Indicator**: Yeşil dikey çizgi (touch pozisyonu)
2. **Merge Animation**: Scale up/down (future)
3. **Score Pop**: Sayı animasyonu (future)
4. **Death Line**: Kırmızı kesik çizgi (uyarı)

### Ses Efektleri (Future)

- Drop sound: "Plop"
- Merge sound: "Ding"
- Game over sound: "Fail trombone"
- High score sound: "Fanfare"

## 🐛 Edge Case'ler

### Çoklu Birleşme

```
Senaryo: 3 dinozor aynı anda çarpışır
Çözüm: İlk tespit edilen pair birleşir, diğerleri next frame
```

### Death Line Oscillation

```
Senaryo: Dinozor death line'da yukarı-aşağı zıplıyor
Çözüm: velocity === 0 kontrolü (durmuş olmalı)
```

### Boundary Clip

```
Senaryo: Dinozor duvar içine giriyor
Çözüm: Matter.js static walls engeller
```

## 📈 Performans Limitleri

### Dinozor Sayısı

- **Optimal**: < 30 dinozor (60 FPS)
- **Acceptable**: 30-50 dinozor (45-60 FPS)
- **Laggy**: > 50 dinozor (< 45 FPS)

### Optimizasyon Teknikleri

1. **Body Sleeping**: Hareketsiz dinozorlar "uyur"
2. **Culling**: Ekran dışı dinozorlar render edilmez (future)
3. **Object Pooling**: Dinozor reuse (future)

---

**Bu mekanikler oyunun core gameplay loop'unu oluşturur!**

