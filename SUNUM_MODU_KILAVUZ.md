# 📖 Sunum Modu Kullanım Kılavuzu

## Hoş Geldiniz!

Artık MPN sunumunuz **iki modda** çalışıyor:
1. **Madde Listesi Modu** - Kısa bullet pointler (varsayılan)
2. **Sunum Modu** - Okuyarak sunabileceğiniz detaylı metinler

## 🎯 Nasıl Kullanılır?

### Mod Değiştirme
Sol üst köşedeki **📖 Sunum Modu** butonuna tıklayın.

- **Madde Listesi Modu**: Kısa, öz bullet pointler görünür
- **Sunum Modu**: Detaylı, okunabilir sunum metinleri görünür

### Sunum Yaparken

1. **Sunum Modu**na geçin (📖 butonu)
2. Her slide'da mavi kutucukta **detaylı metin** göreceksiniz
3. Bu metni **aynen okuyun** - cümle yapısında yazılmıştır
4. 🎤 ikonu sunum metnini gösterir

## 📝 Sunum Metni Özellikleri

### Renkli Vurgular
Metinde göreceksiniz:

- **Mavi** (`strong` etiketli): Önemli kavramlar
- **Sarı** (italic/vurgulu): Anahtar terimler
- **Kırmızı**: Klinik bulgular
- **Yeşil**: İstatistikler ve sayılar

### Örnek Metinden:
```
"Bugün size 57 yaşında erkek bir hastayı sunmak istiyorum. 
Hasta başağrısı ve yorgunluk şikayeti ile kliniğimize başvurmuş."
```

## 🎓 Hangi Bölümlerde Sunum Metni Var?

Şu an **12 önemli bölümde** detaylı sunum metni eklenmiştir:

- **Bölüm 2**: Klinik Olgu
- **Bölüm 3**: MPN Tanımı
- **Bölüm 5**: WHO Klasifikasyonu
- **Bölüm 7**: JAK-STAT Sinyalizasyonu
- **Bölüm 9**: JAK2 V617F Mutasyonu
- **Bölüm 12**: Moleküler Yolaklar
- **Bölüm 15**: Philadelphia Kromozomu
- **Bölüm 19**: Polisitemia Vera
- **Bölüm 22**: PV Tanı Kriterleri
- **Bölüm 30**: PMF Periferik Yayma
- **Bölüm 32**: MPN Karşılaştırması
- **Bölüm 36**: AML Transformasyonu
- **Bölüm 38**: JAK İnhibitörleri
- **Bölüm 40**: Olgu Çözümü ve Özet

## 💡 İpuçları

### Sunum Öncesi
1. Tüm sunumu **bir kez Sunum Modunda** okuyun
2. Zor terimleri not edin ve telaffuzunu öğrenin
3. Kendi yorumlarınızı ekleyebileceğiniz yerleri işaretleyin

### Sunum Sırasında
1. **Yavaş ve anlaşılır** konuşun
2. Önemli terimleri (sarı/mavi vurgulu) **vurgulayarak** söyleyin
3. Sayıları (yeşil vurgulu) **net bir şekilde** okuyun
4. Cümle sonlarında kısa **duraksama** yapın

### Soru-Cevap Sonrası
1. **Madde Listesi Moduna** geçin
2. Sorulan konuyla ilgili bölümü gösterin
3. Bullet pointleri referans olarak kullanın

## 🔧 Teknik Detaylar

### Klavye Kısayolları
Mevcut klavye komutları çalışmaya devam eder:
- **↓ / Page Down**: Sonraki slide
- **↑ / Page Up**: Önceki slide
- **Home**: İlk slide
- **End**: Son slide

### Responsive Tasarım
Sunum metinleri mobil ve tablette de okunabilir.

## 📚 Diğer Bölümleri Eklemek İsterseniz

`presentation-content.js` dosyasını açın ve `presentationTexts` objesine yeni bölümler ekleyin:

```javascript
presentationTexts[BÖLÜM_NO] = `
    <div class="presentation-text">
        <p><span class="speaker-icon">🎤</span> Metniniz buraya...</p>
    </div>
`;
```

## ✅ Başarı Tüyoları

1. **Göz teması** kurun (ekrana çok bakmayın)
2. **Rahat** duruş sergileyeyin
3. **Self-confident** olun - metin sizi destekliyor
4. **Soruları** tahmin edip hazırlıklı olun
5. **Pratik** yapın - en az 2 kez tüm sunumu okuyun

---

**İyi sunumlar! 🎓✨**

Herhangi bir sorunuz olursa, metinleri kendi ifadelerinizle zenginleştirebilirsiniz.
