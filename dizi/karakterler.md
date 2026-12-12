# ARKA SIRA — Karakter referansları

Gerçekçi Türk lise dizisi · İstanbul, Kadıköy · 11-C
Görsel model: Nano Banana (Flow'da en yeni sürüm; NB3 varsa onu seç) → video: Gemini Omni 1.2 Flash

Prompt'lar `visual-skills/image` becerisinin kurallarıyla yazıldı (Serge Shima, CC BY 4.0):
dar ve ölçülebilir tarif, yeri belli kusurlar, çekim yöntemi (sıfat değil), şişirme kelimesi yok.

## Nasıl kullanılır

1. Her karakter için **A (karakter sayfası)** prompt'unu 16:9, 2K üret. 3–4 deneme yap, en iyisini seç.
2. Seçtiğin görseli referans vererek **B (yakın portre)** prompt'unu üret. Omni'de yüzü kilitleyen asıl görsel bu.
3. Beğendiğin görsellerin üzerinde **tek değişiklik** yaparak ilerle, baştan üretme ("edit, don't re-roll").
4. Omni klibinde referans sırası: karakterlerin B portreleri (en fazla 3 kişi) + gerekiyorsa A sayfaları + mekân görseli (toplam en fazla 6).
5. Tüm görselleri indirip `dizi/referans/` gibi kendi klasöründe sakla; dosya adı = karakter adı.

## Ortak okul üniforması (her karakterde aynı)

Lacivert blazer ceket #1F2A44, sol göğüste metin içermeyen küçük işlemeli arma, beyaz gömlek,
lacivert-bordo çizgili kravat (#1F2A44 / #7A1F2B), gri pantolon veya diz hizasında gri pileli etek #6B6E73,
siyah okul ayakkabısı. Kumaş kullanılmış: dirsekte kırışık, yakada hafif yıpranma.

---

## 1. DENİZ (17) — yeni kız, İzmir'den geldi, içine kapanık, sürekli çiziyor

**A — Karakter sayfası**

```
Model: nano-banana-3
Thinking: medium
Size / Ratio: 2K 16:9
Output Format: png

Prompt:
Create a casting reference sheet of one 17-year-old Turkish girl named Deniz, photographed as a real
casting session on a plain warm grey seamless backdrop #B9B4AD, soft north-window daylight, no flash.
Four views left to right on one canvas, same person, same outfit, feet on one baseline: full body
front, full body three-quarter turned right, full body profile, and a head-and-shoulders close-up.
She is 165 cm, slim and narrow-shouldered, with long dark brown wavy hair #3B2A20 falling past her
shoulders, slightly frizzy at the ends, two flyaways above the crown and a small black hair clip
holding the left side back. Olive skin with faint freckles across the nose, thick natural eyebrows,
brown eyes with slightly heavy lids, a thin mouth held closed, a small pale scar under the chin.
Standing a little hunched with her shoulders drawn in, holding a black A5 sketchbook with frayed
corners against her chest; blue ink smudges on the right index and middle fingers. School uniform:
a navy blazer #1F2A44 one size too big with sleeves covering half her hands, small embroidered crest
without text, white shirt, navy and burgundy striped tie #7A1F2B knotted neatly, knee-length grey
pleated skirt #6B6E73, black school shoes with scuffed toes. Shot on a mirrorless camera, 50mm lens,
natural light, no retouch: pores across the nose and cheeks, faint redness at the nostril wings,
creases at the elbow bends, blazer collar sitting slightly askew on the left. Muted natural grade,
low contrast, no added sharpening. An ordinary teenager, not a model. No text, no logos, no
watermarks. Avoid: airbrushed skin, HDR, CGI sheen, glossy hair, model posing, makeup.
```

**B — Yakın portre (A'yı referans vererek)**

```
Model: nano-banana-3
Thinking: medium
Size / Ratio: 2K 3:4

Prompt:
Using the girl from Image 1, create a head-and-shoulders portrait, three-quarter angle facing left,
eye level, 85mm lens, soft window light from the left on a warm grey backdrop #B9B4AD. She looks just
past the camera with a guarded, quiet expression, lips closed. Visible skin pores, freckles, the
small chin scar, flyaways at the crown, natural fabric weave on the blazer. Keep facial features,
hairstyle, hair clip and uniform exactly the same as Image 1. Change nothing else.
Avoid: airbrushed skin, HDR, CGI sheen.
```

---

## 2. KAAN (17) — okulun popüler basketbolcusu, babasıyla arası kötü

**A — Karakter sayfası**

```
Model: nano-banana-3
Thinking: medium
Size / Ratio: 2K 16:9
Output Format: png

Prompt:
Create a casting reference sheet of one 17-year-old Turkish boy named Kaan, photographed as a real
casting session on a plain warm grey seamless backdrop #B9B4AD, soft north-window daylight, no flash.
Four views left to right on one canvas, same person, same outfit, feet on one baseline: full body
front, full body three-quarter turned left, full body profile, and a head-and-shoulders close-up.
He is 185 cm with a lean basketball player's build, long arms and slightly sloped shoulders. Short
dark brown hair #2A1E17, faded at the sides, messy on top. Light olive skin, a faint shadow of
stubble on the jaw, strong straight eyebrows with a small healed cut through the outer end of the
left eyebrow, dark brown eyes that look tired, faint dark circles under them. Standing relaxed with
weight on one leg and one hand in his trouser pocket, a worn orange basketball under his other arm.
School uniform worn carelessly: navy blazer #1F2A44 open, small embroidered crest without text, white
shirt with sleeves pushed to the forearms and the top button undone, navy and burgundy striped tie
#7A1F2B loosened, grey trousers #6B6E73, black school shoes, a plain black sports watch on the left
wrist. Shot on a mirrorless camera, 50mm lens, natural light, no retouch: pores across the nose and
forehead, two small acne marks on the right cheek, a red mark on the knuckles of the right hand,
creases across the shirt at the waist. Muted natural grade, low contrast, no added sharpening.
Handsome in an ordinary way, not a model. No text, no logos, no watermarks. Avoid: airbrushed skin,
HDR, CGI sheen, gym-poster muscles, model posing.
```

**B — Yakın portre**

```
Model: nano-banana-3
Thinking: medium
Size / Ratio: 2K 3:4

Prompt:
Using the boy from Image 1, create a head-and-shoulders portrait, three-quarter angle facing right,
eye level, 85mm lens, soft window light from the right on a warm grey backdrop #B9B4AD. He looks
straight into the lens, jaw set, half a second away from a smirk that does not reach his eyes.
Visible stubble shadow, the small cut in the left eyebrow, skin pores, loosened tie. Keep facial
features, hairstyle and uniform exactly the same as Image 1. Change nothing else.
Avoid: airbrushed skin, HDR, CGI sheen.
```

---

## 3. ECE (16) — Deniz'in sıra arkadaşı, konuşkan, dedikoducu, çok sadık

**A — Karakter sayfası**

```
Model: nano-banana-3
Thinking: medium
Size / Ratio: 2K 16:9
Output Format: png

Prompt:
Create a casting reference sheet of one 16-year-old Turkish girl named Ece, photographed as a real
casting session on a plain warm grey seamless backdrop #B9B4AD, soft north-window daylight, no flash.
Four views left to right on one canvas, same person, same outfit, feet on one baseline: full body
front, full body three-quarter turned right, full body profile, and a head-and-shoulders close-up.
She is 158 cm, short with a soft round build and a round face. Chestnut brown hair #6B3E26 pulled
into a high ponytail with a burgundy velvet scrunchie, loose strands framing both temples. Light warm
skin, a dimple in the right cheek, wide expressive dark eyes, eyebrows slightly raised as if about to
tell a secret, small silver stud earrings. Standing turned toward the viewer mid-gesture, one hand
holding a phone with a cracked lower-left corner in a pink case. School uniform: navy knitted sweater
vest over the white shirt instead of the blazer, small embroidered crest without text, navy and
burgundy striped tie #7A1F2B slightly crooked, knee-length grey pleated skirt #6B6E73, black school
shoes, white socks pulled to different heights. Shot on a mirrorless camera, 50mm lens, natural
light, no retouch: pores and faint redness on the cheeks, a small mole above the upper lip on the
left, pilling on the sweater vest at the waist, creased shirt cuffs. Muted natural grade, low
contrast, no added sharpening. An ordinary teenager, not a model. No text, no logos, no watermarks.
Avoid: airbrushed skin, HDR, CGI sheen, glossy hair, heavy makeup, model posing.
```

**B — Yakın portre**

```
Model: nano-banana-3
Thinking: medium
Size / Ratio: 2K 3:4

Prompt:
Using the girl from Image 1, create a head-and-shoulders portrait, three-quarter angle facing right,
eye level, 85mm lens, soft window light on a warm grey backdrop #B9B4AD. She leans slightly toward
the camera with a wide conspiratorial grin, the right-cheek dimple deep, eyebrows raised. Visible
pores, the mole above the lip, loose strands at the temples. Keep facial features, ponytail,
scrunchie, earrings and uniform exactly the same as Image 1. Change nothing else.
Avoid: airbrushed skin, HDR, CGI sheen.
```

---

## 4. MERT (17) — sınıfın komiği, matematik dahisi, Kaan'ın çocukluk arkadaşı

**A — Karakter sayfası**

```
Model: nano-banana-3
Thinking: medium
Size / Ratio: 2K 16:9
Output Format: png

Prompt:
Create a casting reference sheet of one 17-year-old Turkish boy named Mert, photographed as a real
casting session on a plain warm grey seamless backdrop #B9B4AD, soft north-window daylight, no flash.
Four views left to right on one canvas, same person, same outfit, feet on one baseline: full body
front, full body three-quarter turned left, full body profile, and a head-and-shoulders close-up.
He is 172 cm, lanky and narrow with slightly rounded shoulders. Thick curly black hair #1A1714,
uncombed and taller on top. Light olive skin, thin round wire-rim glasses sitting a little low on his
nose, quick dark eyes, a lopsided grin showing slightly crooked lower teeth, a few small acne spots
on the forehead. Standing with his weight back, one hand spinning a pen, a scientific calculator in
the other hand. School uniform: navy blazer #1F2A44 buttoned wrong by one button, small embroidered
crest without text, three pens clipped in the breast pocket, white shirt, navy and burgundy striped
tie #7A1F2B too short, grey trousers #6B6E73 a little short at the ankle showing mismatched socks,
one navy and one green, black school shoes. Shot on a mirrorless camera, 50mm lens, natural light,
no retouch: pores on the nose, faint shine on the forehead, a fingerprint smudge on the right lens of
the glasses, creases at the blazer elbows. Muted natural grade, low contrast, no added sharpening.
An ordinary teenager, not a model. No text, no logos, no watermarks. Avoid: airbrushed skin, HDR,
CGI sheen, nerd costume exaggeration, model posing.
```

**B — Yakın portre**

```
Model: nano-banana-3
Thinking: medium
Size / Ratio: 2K 3:4

Prompt:
Using the boy from Image 1, create a head-and-shoulders portrait, three-quarter angle facing left,
eye level, 85mm lens, soft window light on a warm grey backdrop #B9B4AD. He pushes his glasses up
with one finger while holding back a laugh, eyes creased, mouth pressed into a crooked line.
Visible pores, forehead acne spots, the smudge on the right lens, curly flyaways. Keep facial
features, hair, glasses and uniform exactly the same as Image 1. Change nothing else.
Avoid: airbrushed skin, HDR, CGI sheen.
```

---

## 5. SELİN HOCA (34) — edebiyat öğretmeni, sınıf rehberi

**A — Karakter sayfası**

```
Model: nano-banana-3
Thinking: medium
Size / Ratio: 2K 16:9
Output Format: png

Prompt:
Create a casting reference sheet of one 34-year-old Turkish woman named Selin, a high school
literature teacher, photographed as a real casting session on a plain warm grey seamless backdrop
#B9B4AD, soft north-window daylight, no flash. Four views left to right on one canvas, same person,
same outfit, feet on one baseline: full body front, full body three-quarter turned right, full body
profile, and a head-and-shoulders close-up. She is 168 cm with an average build. Shoulder-length
straight dark auburn hair #5A2E22, tucked behind her right ear, a few grey strands at the left
temple. Light warm skin, faint crow's feet at the outer corners of warm brown eyes, fine lines at
the mouth corners, tortoiseshell reading glasses pushed up on her head. Calm, attentive expression,
standing upright holding two worn paperback novels and a red pen against her hip. Clothes: a mustard
knit cardigan #C8962E over a cream blouse #EFE6D2, dark charcoal straight trousers, brown leather
loafers worn at the toes, a thin silver watch, a brown leather tote bag over the left shoulder.
Shot on a mirrorless camera, 50mm lens, natural light, no retouch: pores and slight unevenness of
skin tone on the cheeks, a red-ink mark on the side of the right hand, pilling on the cardigan
cuffs, creases at the trouser knees. Muted natural grade, low contrast, no added sharpening. An
ordinary schoolteacher, not a model. No text, no logos, no watermarks. Avoid: airbrushed skin, HDR,
CGI sheen, glamour styling, model posing.
```

**B — Yakın portre**

```
Model: nano-banana-3
Thinking: medium
Size / Ratio: 2K 3:4

Prompt:
Using the woman from Image 1, create a head-and-shoulders portrait, three-quarter angle facing right,
eye level, 85mm lens, soft window light on a warm grey backdrop #B9B4AD. She has just taken her
reading glasses off and holds them by one arm, looking at the viewer with a small knowing half-smile.
Visible crow's feet, the grey strands at the temple, skin pores, cardigan knit texture. Keep facial
features, hair and clothes exactly the same as Image 1. Change nothing else.
Avoid: airbrushed skin, HDR, CGI sheen.
```

---

## 6. Grup boy referansı (5 karakterin A görselleri hazır olunca)

```
Model: nano-banana-3
Thinking: high
Size / Ratio: 2K 16:9

Prompt:
Image 1: Deniz. Image 2: Kaan. Image 3: Ece. Image 4: Mert. Image 5: Selin (use each only for face,
hair, body and outfit; ignore their backdrops). Create a casting line-up photo of these five people
standing side by side on a plain warm grey seamless backdrop #B9B4AD, full body, feet on one
baseline, facing the camera, soft north-window daylight, 35mm lens at chest height. Left to right:
Selin, Mert, Ece, Deniz, Kaan, with true relative heights: Kaan 185 cm, Mert 172 cm, Selin 168 cm,
Deniz 165 cm, Ece 158 cm. Neutral relaxed expressions. Keep every face, hairstyle and outfit exactly
the same as in its reference image. Real casting photo, no retouch, visible skin texture, muted
natural grade. No text, no logos, no watermarks. Avoid: airbrushed skin, HDR, CGI sheen.
```

---

## Sorun çıkarsa (tek değişiklik kuralı)

- **Yüz fazla güzelleşti / manken gibi:** Aynı prompt'a tek satır ekle, örnek: `Narrower eyes with heavier lids, slightly asymmetric face, flatter cheekbones. Keep everything else identical.`
- **Kıyafet değişti:** `Keep the uniform exactly as Image 1: navy blazer #1F2A44, striped tie #7A1F2B, grey skirt #6B6E73. Change nothing else.`
- **Görsel fazla parlak / yapay:** `Flatter natural grade, lower contrast, visible film-like grain, no bloom. Change nothing else.`
- Baştan üretmek yerine iyi olana bu düzeltmeleri yap; 7–8 düzeltme zinciri yerine onaylı ana görselden 1–2 adım dallan.

*Prompt yöntemi: visual-skills, Serge Shima (CC BY 4.0) — github.com/smixs/visual-skills*
