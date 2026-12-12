---

## 6. Üretim notları

**Kredi hesabı (720p).**

| Kalem | Hesap | Kredi |
|---|---|---|
| Tek deneme | 30 klip × 30 | 900 |
| Gerçekçi bütçe | Her klip için ortalama 3 deneme | ≈ 2.700 |
| Mekân ve aksesuar görselleri | | Ayrı |
| Toplam | Hesaplara bölüştür | ≈ 3.000 |

**Sıra.**
1. Karakter B portrelerini üret.
2. Mekân ve aksesuar görsellerini üret.
3. Klipleri 01'den 30'a doğru üret.
4. Her klipten en iyi denemeyi `dizi/klipler/b01/k01.mp4`, `k02.mp4` … olarak indir.

**10 sn kuralı.** Klipleri 15 sn'ye uzatma: 11. saniyeden sonrası iki kat kredi yer.

**Yüz kaydıysa.**
- Aynı prompt'un sonuna şu satırı ekle: `Preserve the exact faces from the reference images in every frame.`
- Kalabalık sahnede kopya yüz çıkarsa şunu ekle: `Their faces, hairstyles and clothes are all clearly different. No look-alike students in the background.`

**Tek plan çıktıysa (kesme yoksa).** Şunu ekle: `This is a multi-shot sequence with visible hard cuts between the timed beats. Each beat uses a different angle.`

**Diyalog hızlandıysa.** O klibin repliğini kısalt. 10 sn içinde rahat okunabilen en fazla 2–3 kısa cümle sığar.

**Ses.**
- Omni'nin ürettiği Türkçe dudak senkronlu sesi koruyacağız.
- Bir karakterin sesi klipten klibe çok değişirse o replikleri ElevenLabs ile aynı sesle yeniden seslendirip dudak hareketine oturtacağım.
- Replik listesi ve zaman kodları: `dizi/bolum01_replikler.json`.
- Müzik ve sessizlikler kurgu aşamasında eklenir, o yüzden prompt'larda "no background music" yazıyor.

## 7. Kontroller (gönderilmeden önce yapıldı)

**Dramaturji kontrolü.**
- **Sahne formülü:** Deniz'in arzusu görünmeden bir köşe bulmak. Engel Kaan, sınıfın bakışları ve kendi kalbi. Geometri: arka sıra pencere ile kapı ve koridorun iki ucu. Ritim: her perde uzun planla başlar, kısa insertle biter.
- **Üç detay:** Her klipte bir mekân baskısı, bir beden hareketi ve bir ses ya da motif yazılı. Örnekler:
  - Mekân: ışık şeridi, titreyen floresan, koliler.
  - Beden: yutkunma, çene kasılması, sallanan diz.
  - Ses/motif: kalem çiziği, zil, top.
- **Üç iş kuralı:** Her klip duyguyu değiştiriyor, olayı ilerletiyor ya da baskıyı artırıyor. Hiçbir klip salt "güzel plan" değil.
- **Gerekçeli kamera:** Her yaklaşmanın bir sebebi var (karar, fark etme, cevap). Geri kalan planlar sabit.

**İzleyici tutma kontrolü.**
- **Premis bir cümle.** Arc 5'e uygun olarak soru açık kalıyor.
- **Bloklar:** Her klibin "verdiği şey" farklı; komşu iki klip aynı şeyi vermiyor. En çok kesmeye yaklaştığım klip 21 (sayfa çevirme). Kaldı, çünkü gelecek doruğun (Ece'yi ve Mert'i çizdi, sırada kim var?) ve 27. klipteki "herkesi çizmiş" anının kurulumu.
- **Duraklama:** Klip 25, darbeden önceki bilinçli sessizlik.
- **Ses kavisi:** Her perde sınırında bir katman giriyor ya da çıkıyor. Hiçbir müzik baştan sona aynı kalmıyor.
- **Geniş kitle filtresi:** Yerel kelimeler (simit, kanka, hocam) görüntüde zaten anlaşılıyor. Sözlük gerektiren bir şey yok.
- **Doruk ve son kare:** Doruk Klip 28, son kare Klip 30.

*Yöntem: visual-skills/video, Serge Shima (CC BY 4.0) — github.com/smixs/visual-skills*
