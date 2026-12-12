# -*- coding: utf-8 -*-
"""ARKA SIRA — 1. Bölüm "Yeni Kız" prompt üreticisi.

Çalıştır:  python3 dizi/bolum01.py
Üretir:    dizi/bolum01.md (çekim listesi + 30 hazır Omni prompt'u)
           dizi/bolum01_replikler.json (seslendirme / altyazı için replikler)

Her klip kendi kimlik + üslup bloğunu tekrar eder (modelin klipler arası hafızası yok).
Yöntem: visual-skills/video (Serge Shima, CC BY 4.0).
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

# ---------------------------------------------------------------- referanslar
CHAR = {
    "DENIZ": "Deniz: 17-year-old Turkish girl, 165 cm, slim, narrow shoulders, long dark brown wavy hair #3B2A20 past the shoulders with a small black clip on the left side, olive skin, faint freckles, heavy-lidded brown eyes, small pale scar under the chin; oversized navy blazer #1F2A44 with sleeves over half her hands, white shirt, navy-burgundy striped tie #7A1F2B, knee-length grey pleated skirt #6B6E73, black school shoes; blue ink on her right fingers.",
    "DENIZ_EV": "Deniz (at home): 17-year-old Turkish girl, long dark brown wavy hair #3B2A20 loose, small black clip on the left side, olive skin, faint freckles, heavy-lidded brown eyes, small pale scar under the chin; grey oversized hoodie; blue ink on her right fingers.",
    "KAAN": "Kaan: 17-year-old Turkish boy, 185 cm, lean basketball build, short dark brown hair #2A1E17 faded at the sides and messy on top, light olive skin, stubble shadow, small healed cut through the outer end of the left eyebrow, tired dark brown eyes; navy blazer #1F2A44 worn open, white shirt sleeves pushed up, loosened navy-burgundy striped tie #7A1F2B, grey trousers #6B6E73, black sports watch on the left wrist.",
    "ECE": "Ece: 16-year-old Turkish girl, 158 cm, round face, chestnut hair #6B3E26 in a high ponytail with a burgundy velvet scrunchie, dimple in the right cheek, small mole above the upper lip on the left, silver stud earrings; navy sweater vest over a white shirt, crooked navy-burgundy striped tie #7A1F2B, grey pleated skirt #6B6E73; phone in a pink case with a cracked corner.",
    "MERT": "Mert: 17-year-old Turkish boy, 172 cm, lanky, thick curly black hair #1A1714, thin round wire-rim glasses low on his nose with a smudge on the right lens, lopsided grin; navy blazer #1F2A44 buttoned one button wrong, three pens in the breast pocket, too-short navy-burgundy striped tie #7A1F2B, grey trousers #6B6E73 short at the ankle, one navy and one green sock.",
    "SELIN": "Selin Hoca: 34-year-old Turkish literature teacher, 168 cm, shoulder-length straight dark auburn hair #5A2E22 tucked behind her right ear, a few grey strands at the left temple, faint crow's feet, tortoiseshell glasses pushed up on her head; mustard knit cardigan #C8962E over a cream blouse #EFE6D2, charcoal trousers, brown leather tote, red pen.",
}

LOC = {
    "BAHCE": "the courtyard of an old four-storey stone high school in Kadıköy, Istanbul: worn paving stones, a large plane tree with a low stone wall around it, one outdoor basketball hoop by a chain-link fence",
    "SINIF": "classroom 11-C: paired light-wood desks in three rows, a whiteboard at the front, tall windows along the left wall with radiators beneath, the back-row desk by the window",
    "KORIDOR": "a long school corridor: terrazzo floor, tall windows on one side throwing stripes of light, pale green walls, wooden classroom doors, cork boards without readable text",
    "ODA": "Deniz's small bedroom at night: a desk under the window with one warm desk lamp, unopened moving boxes stacked against the wall, bare walls",
    "SOKAK": "a sloping street in Kadıköy at dusk running down to the sea: tram rails, small shops switching on their lights, a ferry on the water in the distance",
}

PROP = {
    "P_DEFTER": "the black A5 sketchbook with frayed corners (closed)",
    "P_SAYFA": "the sketchbook pages with pencil sketches of classmates",
    "P_CIZIM": "the pencil portrait of Kaan drawn in the sketchbook",
}

# Görsel dosya adları (kullanıcı kendi klasöründe böyle adlandırır)
FILE = {
    "DENIZ": "deniz_B.png", "DENIZ_EV": "deniz_ev.png", "KAAN": "kaan_B.png", "ECE": "ece_B.png",
    "MERT": "mert_B.png", "SELIN": "selin_B.png",
    "BAHCE": "mekan_bahce.png", "SINIF": "mekan_sinif.png", "KORIDOR": "mekan_koridor.png",
    "ODA": "mekan_oda.png", "SOKAK": "mekan_sokak.png",
    "P_DEFTER": "prop_defter.png", "P_SAYFA": "prop_sayfalar.png", "P_CIZIM": "prop_kaan_cizim.png",
}

STYLE = (
    "Realistic live-action Turkish high school drama, filmed like a contemporary streaming series: "
    "real lenses (35mm, 50mm, 85mm), natural motivated light, muted grade of navy, grey and warm wood tones, "
    "soft film grain, natural skin texture with pores, ordinary-looking teenagers. 16:9, 10 seconds."
)
RULES = (
    "All speech is in Turkish with natural lip-sync and natural speed. Only the named characters speak. "
    "Extra students are clearly different people from the named characters. "
    "No background music, no subtitles, no on-screen text, no logos. "
    "Faces, hair and clothes stay exactly as in their reference images for the whole clip."
)

# ---------------------------------------------------------------- klipler
# her klip: id, sahne, işlev, kısa Türkçe özet, kamera, kurgu sesi (müzik/ses katmanı), blok neyi verir,
#           refs, gövde (İngilizce, zaman kodlu), replikler [(karakter, saniye, söyleyiş, metin)], bitiş karesi
C = []
def clip(**k):
    C.append(k)

# ===== PERDE 1 — SABAH (00:00–01:00) — kurgu: müzik yok, sadece okulun kendi sesi
clip(id=1, perde="1 · Sabah", fn="Hook / Establish",
     tr="Deniz okul kapısında; herkes akarken o kıpırdamıyor, defteri göğsünde.",
     cam="24→50mm, statik, sonra karar anında yavaş yaklaşma", ses="Müzik yok. Kalabalık, martı, 8. sn'de zil.",
     gift="Duygu: yabancılık — burada kimse onu tanımıyor.",
     refs=["DENIZ", "BAHCE"],
     body="""0–3s: Wide shot, 24mm, static, at the school gate in early morning. Students in navy uniforms stream past on both sides of the frame; Deniz stands still in the middle, the only one not moving, the black A5 sketchbook pressed flat against her chest.
3–7s: Medium close-up, 50mm, slow push-in that starts when she decides to go in: her thumb rubs the frayed corner of the sketchbook, she swallows, takes one breath and steps forward.
7–10s: Over-the-shoulder from behind her as the courtyard opens up: the old stone building, the plane tree, the basketball hoop.
Light: low cold morning sun from frame right, long shadows, damp paving stones reflecting the sky.
Audio: footsteps and overlapping student chatter in Turkish, one seagull overhead, a school bell rings once at 8s.""",
     lines=[],
     end="Deniz's back, small against the full courtyard, sketchbook at her side.")

clip(id=2, perde="1 · Sabah", fn="Reveal / Power",
     tr="Turuncu top Deniz'in ayağına çarpar; Kaan yüzüne bakmadan topu alır, omzu omzuna değer.",
     cam="35mm statik → 85mm yakın", ses="Müzik yok. Top sekmesi, ayakkabı gıcırtısı.",
     gift="Bilgi + gerilim: Kaan onu görmüyor bile.",
     refs=["DENIZ", "KAAN", "BAHCE"],
     body="""0–4s: Medium-wide shot, 35mm, static. A worn orange basketball rolls into frame across the damp paving and stops against Deniz's black school shoe. She looks down at it.
4–8s: Kaan jogs in from frame left, tall, blazer open, tie loose. He scoops the ball up without looking at her face; his shoulder passes a hand's width from hers and she steps back half a step.
8–10s: Close-up of Deniz, 85mm: her eyes follow him out of frame right, then drop to the sketchbook.
Light: cold low morning sun, wet stones reflecting the sky.
Audio: the ball bouncing three times then rolling, a sneaker squeak, courtyard chatter.""",
     lines=[("KAAN", 5, "calls over his shoulder to a friend off-screen, without stopping", "Geliyorum, bekle!")],
     end="Deniz's lowered eyes as the bouncing fades.")

clip(id=3, perde="1 · Sabah", fn="Establish / Detail",
     tr="Koridorda Selin Hoca Deniz'i karşılar, mürekkepli parmaklarını fark eder.",
     cam="35mm geniş → 50mm ikili", ses="Müzik yok. Yankılı adımlar, kapı arkasında sınıf uğultusu, kalorifer tıkırtısı.",
     gift="Duygu: küçük bir sıcaklık — biri onu bekliyormuş.",
     refs=["SELIN", "DENIZ", "KORIDOR"],
     body="""0–3s: Wide shot, 35mm, static: the long corridor, stripes of morning window light across the terrazzo. Deniz waits outside a closed classroom door, shifting her weight from foot to foot.
3–8s: Selin walks in from the far end, tote on her shoulder, red pen in hand, and stops at a respectful distance. Medium two-shot, 50mm.
8–10s: Selin's eyes drop to the blue ink on Deniz's fingers; she smiles slightly and presses the door handle.
Light: cool window stripes, warm cardigan colour as the only warm note.
Audio: echoing footsteps, muffled class noise behind the door, a radiator ticking.""",
     lines=[("SELIN", 4, "says warmly", "Deniz, değil mi? İzmir'den. Hoş geldin."),
            ("DENIZ", 7, "says quietly, gripping the sketchbook", "Teşekkürler hocam.")],
     end="The door swinging open and class noise spilling out.")

clip(id=4, perde="1 · Sabah", fn="Power / Pressure",
     tr="Selin Hoca Deniz'i 11-C'ye tanıtır; 28 kafa döner, fısıltı dalgası.",
     cam="24mm arkadan geniş → 50mm önden → 85mm yakın", ses="Müzik yok. Sandalye sürtmesi, fısıltı, öksürük; titreyen floresan vızıltısı.",
     gift="Baskı: herkesin bakışı üstünde.",
     refs=["SELIN", "DENIZ", "SINIF"],
     body="""0–4s: Wide shot from the back of the classroom, 24mm, static: twenty-eight students at paired desks turn their heads toward the front, where Selin and Deniz have just come in.
4–8s: Medium shot from the front, 50mm: Selin at the teacher's desk, Deniz beside her with both hands on the sketchbook.
8–10s: Close-up of Deniz, 85mm: her eyes scan the rows, her lips press together.
Light: cool daylight from the tall windows on the left, fluorescent tubes on, one tube flickering faintly.
Audio: chairs scraping, a wave of whispering, one student coughs.""",
     lines=[("SELIN", 4, "says calmly to the class", "Arkadaşlar, bu Deniz. Bugünden itibaren bizimle.")],
     end="Deniz's eyes stopping on something at the back of the room.")

clip(id=5, perde="1 · Sabah", fn="Detail / Shift",
     tr="Deniz koridordan geçip pencere kenarındaki tek boş sıraya oturur; ilk kez omuzları iner.",
     cam="35mm arkadan takip → 50mm statik", ses="Müzik yok. Ahşap zeminde adımlar; ani sessizlikte nefes verişi.",
     gift="Duygu: kısa bir rahatlama — kendine bir köşe buldu.",
     refs=["DENIZ", "ECE", "SINIF"],
     body="""0–3s: Medium-wide shot, 35mm, down the aisle toward the back row: one empty desk by the window, sun lying across it, a radiator beneath.
3–7s: Tracking behind Deniz at walking pace as she walks the aisle; students' eyes follow her, hers stay down. Ece, at the desk across the aisle, watches her with open curiosity, phone half-hidden under her desk.
7–10s: Medium close-up, 50mm, static: Deniz sits at the window desk, sets the sketchbook down square on the wood and lets out a breath; her shoulders drop for the first time.
Light: a sun patch on the back-row desk, cooler light everywhere else.
Audio: footsteps on the wooden floor, a chair dragged back, her exhale clear in a sudden lull.""",
     lines=[],
     end="Deniz settled in the window seat, sunlight across the black sketchbook cover.")

clip(id=6, perde="1 · Sabah", fn="Pressure / Power",
     tr="Kaan geç girer, doğruca arka sıraya yürür, Deniz'in üstünde durur: \"Orası benim yerim.\"",
     cam="35mm geniş → oturan Deniz hizasından alt açı 50mm → 85mm yakın", ses="Kurgu: tek, alçak bir çello notası girer. Kapı çarpması; sınıf susar.",
     gift="Çatışma başlar: yer onun değilmiş.",
     refs=["KAAN", "DENIZ", "SELIN", "SINIF"],
     body="""0–3s: Wide shot from the back, 35mm: the classroom door bangs open and Kaan comes in late, basketball under his arm, hair damp with sweat, giving Selin a short nod and no apology.
3–7s: He walks down the aisle straight to the back window desk and stops beside it. Low-angle medium shot from Deniz's seated height, 50mm: he stands over her and blocks the sun; the shadow of his body falls across her sketchbook.
7–10s: Close-up of Deniz, 85mm: she looks up at him, her fingers flatten on the sketchbook cover.
Light: his body cuts the window light; she goes into shadow.
Audio: the door bang, his sneakers on wood, the whole class going quiet, the radiator ticking.""",
     lines=[("KAAN", 7, "says flatly, looking down at her", "Orası benim yerim.")],
     end="Deniz's upturned face inside his shadow.")

# ===== PERDE 2 — SINIF (01:00–02:00) — kurgu: çello tek nota, sınıfın sessizliği
clip(id=7, perde="2 · Sınıf", fn="Pressure / Reaction",
     tr="Deniz kalkmaz: \"Boştu ama.\" Kaan: \"Hep boş olur. Ben gelene kadar.\" Ece telefonu kaldırır, Mert keyifle döner.",
     cam="50mm profil ikili → 35mm tepki", ses="Çello sürer. Sınıf tamamen sessiz; sandalye gıcırtısı.",
     gift="Duygu: Deniz'in sessiz inadı — geri adım atmıyor.",
     refs=["DENIZ", "KAAN", "ECE", "MERT", "SINIF"],
     body="""0–4s: Medium two-shot in profile, 50mm: Kaan standing, Deniz seated. She does not get up; her hands stay on the sketchbook.
4–7s: Kaan rests one hand on the edge of her desk and leans a little closer.
7–10s: Reaction shot, 35mm, static: Ece across the aisle raising her phone halfway above her desk, eyebrows up; Mert two rows ahead turned fully round in his chair, grinning, pushing his glasses up with one finger.
Light: cool window daylight, Kaan's back rim-lit.
Audio: total classroom silence apart from the radiator ticking and one creaking chair.""",
     lines=[("DENIZ", 1, "says quietly without moving", "Boştu ama."),
            ("KAAN", 4, "says low, leaning in", "Hep boş olur. Ben gelene kadar.")],
     end="Mert's delighted grin.")

clip(id=8, perde="2 · Sınıf", fn="Power / Detail",
     tr="Selin Hoca sesini yükseltmeden Kaan'ı ön sıraya oturtur; Kaan çantayı sertçe bırakır; Deniz defteri açar.",
     cam="35mm önden geniş → 50mm → Deniz'in omzu üstünden", ses="Çello çıkar. Çanta gümlemesi, bastırılmış gülüşler; ilk kalem çiziği.",
     gift="Güç değişir: öğretmen Deniz'den yana.",
     refs=["SELIN", "KAAN", "DENIZ", "SINIF"],
     body="""0–3s: Wide shot from the front, 35mm: Selin at the whiteboard, marker in hand, not raising her voice.
3–7s: Medium shot, 50mm: Kaan's jaw tightens; he holds Deniz's eyes one beat too long, then drops into the empty desk directly in front of her, letting his bag hit the floor hard.
7–10s: Over Deniz's shoulder, 50mm: Kaan's broad back now fills half her view. She opens the sketchbook and the pencil touches the paper.
Light: cool window light, overhead fluorescents.
Audio: the bag's thud, a few students laughing under their breath, a marker squeak, then a dry pencil scratch.""",
     lines=[("SELIN", 1, "says evenly, without looking away from him", "Kaan. Ön sıra boş. Otur lütfen.")],
     end="The pencil's first line on a blank page.")

clip(id=9, perde="2 · Sınıf", fn="Reaction / Character",
     tr="Mert Kaan'a fısıldar: \"Kanka, ilk gün yerini kaptırdın. Efsane.\" Kaan dirsek atar.",
     cam="50mm ikili, statik", ses="Mert'in bastırılmış kahkahası, sandalye gıcırtısı, biri \"şşt\" der.",
     gift="Mizah: gerilim ilk kez gülünç hale gelir.",
     refs=["MERT", "KAAN", "SINIF"],
     body="""0–4s: Medium two-shot, 50mm, static: Mert leans across the aisle toward Kaan, one hand cupped beside his mouth.
4–7s: Kaan, without looking, drives his elbow into Mert's ribs; Mert folds over in silent laughter, his glasses sliding down his nose.
7–10s: Kaan slumps back, arms crossed, staring at the board, a muscle working in his jaw.
Light: cool window light, flat fluorescent overhead.
Audio: Mert's muffled snort, a chair creak, a classmate hissing for quiet.""",
     lines=[("MERT", 0.5, "whispers, delighted", "Kanka, ilk gün yerini kaptırdın. Efsane.")],
     end="Kaan's crossed arms and set jaw.")

clip(id=10, perde="2 · Sınıf", fn="Shift",
     tr="Ece Deniz'e eğilir: \"Takma onu. Ben Ece. Bu arada şu an herkes seni konuşuyor.\" Deniz'in dudağının kenarı kalkar.",
     cam="50mm ikili → 85mm yakın", ses="Ece'nin fısıltısı, kucağında tek titreşim, kalem çiziği.",
     gift="Duygu: ilk müttefik — yalnız değil.",
     refs=["ECE", "DENIZ", "SINIF"],
     body="""0–3s: Medium two-shot across the aisle, 50mm: Ece leans her whole body toward Deniz, ponytail swinging, phone in her lap.
3–8s: Ece whispers fast, grinning, the right-cheek dimple deep.
8–10s: Close-up of Deniz, 85mm: the corner of her mouth lifts a few millimetres and she looks down to hide it.
Light: the sun patch on Deniz's desk, Ece in cooler light.
Audio: Ece's whisper, a pencil scratching, Ece's phone vibrating once in her lap.""",
     lines=[("ECE", 3, "whispers fast, grinning", "Takma onu. Ben Ece. Bu arada şu an herkes seni konuşuyor.")],
     end="Deniz's hidden half-smile.")

clip(id=11, perde="2 · Sınıf", fn="Detail / Pressure",
     tr="Ders: Selin Hoca dize okur; Deniz'in kalemi bir boynu, bir kulağı çizer; Kaan'ın ters telefonu titrer, dizi sallanır.",
     cam="35mm geniş → 100mm makro insert → 50mm arkadan", ses="Selin'in sesi, yakın ve yüksek kalem çiziği, ahşapta telefon titreşimi.",
     gift="Bilgi: Deniz onu çiziyor; Kaan'ın derdi var (telefon).",
     refs=["SELIN", "DENIZ", "KAAN", "SINIF"],
     body="""0–3s: Wide shot, 35mm: Selin walks slowly between the desks reading from a worn paperback.
3–7s: Insert, 100mm macro, over Deniz's hand: her pencil sketches the line of a boy's neck and ear in quick strokes; blue ink on her fingers.
7–10s: Medium close-up of Kaan from behind, Deniz's angle, 50mm: his phone vibrates face-down on the desk; he flips it, looks at the screen, turns it back over hard; his knee bounces under the desk.
Light: afternoon window light moving lower, dust visible in the beam.
Audio: Selin's reading voice, a close loud pencil scratch, the phone buzzing against wood.""",
     lines=[("SELIN", 0.5, "reads aloud slowly from the book", "Her yüzün arkasında, söylenmemiş bir cümle durur.")],
     end="Kaan's knee bouncing under the desk.")

clip(id=12, perde="2 · Sınıf", fn="Impact (perde) / Reaction",
     tr="Selin Hoca Deniz'e sorar; Deniz defteri kapatır: \"Bence... kimse göründüğü gibi değil.\" Kaan'ın başı birkaç derece döner.",
     cam="50mm → 85mm yavaş yaklaşma → Deniz'den Kaan'a netlik kaydırma", ses="Kapak şaklaması, kısa sessizlik, 9. sn'de kalem yere düşer.",
     gift="Kırılma: Deniz'in sesi ilk kez Kaan'a ulaşır.",
     refs=["SELIN", "DENIZ", "KAAN", "SINIF"],
     body="""0–3s: Medium shot, 50mm: Selin stops beside the back row and looks at Deniz.
3–4s: Insert: Deniz snaps the sketchbook shut.
4–8s: Close-up of Deniz, 85mm, slow push-in that starts as she begins to answer: she swallows first, then speaks.
8–10s: Rack focus from Deniz in the background to Kaan in the foreground: his head turns a few degrees toward her, not all the way.
Light: low sun on Deniz's half of the frame, Kaan in shade.
Audio: the snap of the cover, a beat of silence, her pencil rolling off the desk and hitting the floor at 9s.""",
     lines=[("SELIN", 0.5, "asks gently", "Deniz, sen ne anladın bu dizeden?"),
            ("DENIZ", 5, "says quietly, after a swallow", "Bence... kimse göründüğü gibi değil.")],
     end="Kaan's profile half-turned toward her.")

# ===== PERDE 3 — TENEFFÜS (02:00–03:00) — kurgu: hafif gitar tıngırtısı girer (13), 17'de kesilir
clip(id=13, perde="3 · Teneffüs", fn="Establish / Shift",
     tr="Zil; koridor taşar; Ece Deniz'i kolundan çekip kalabalığın içinden götürür.",
     cam="24mm geniş → 35mm elde takip", ses="Kurgu: hafif akustik gitar tıngırtısı girer. Zil, koridor uğultusu.",
     gift="Enerji: dünya açılır, Deniz sürüklenir.",
     refs=["ECE", "DENIZ", "KORIDOR"],
     body="""0–2s: The bell rings loud. Wide shot, 24mm: the corridor floods with students pouring out of every door.
2–7s: Handheld tracking shot, 35mm, following Ece as she pulls Deniz by the blazer sleeve through the crowd, talking over her shoulder.
7–10s: Deniz is jostled, clutching the sketchbook, but almost smiling.
Light: bright window stripes across the terrazzo, people crossing through them.
Audio: the bell, roaring chatter, doors banging, many footsteps.""",
     lines=[("ECE", 3, "calls back over her shoulder", "Gel, sana okulu anlatayım. Kim kimdir, kim kimle küs.")],
     end="Ece and Deniz bursting out through a door into daylight.")

clip(id=14, perde="3 · Teneffüs", fn="Context / Detail",
     tr="Çınarın altındaki taş duvar; Ece simitle Kaan'ı gösterir: \"Herkes ona aşık, o kimseye.\" Deniz bakışını kaçırır.",
     cam="35mm geniş → 50mm ikili", ses="Gitar sürer. Bahçe gürültüsü, uzakta top sekmesi.",
     gift="Bilgi: Kaan kim — ve kimseyi sevmiyor.",
     refs=["ECE", "DENIZ", "BAHCE"],
     body="""0–3s: Wide shot, 35mm: the courtyard at break, students everywhere; Ece and Deniz sit on the low stone wall around the plane tree, Ece eating a simit.
3–8s: Medium two-shot, 50mm: Ece points off-screen with the simit while she talks.
8–10s: Deniz follows the point, then deliberately looks away and down at her sketchbook.
Light: midday sun, leaf shadows moving across their faces.
Audio: courtyard noise, a basketball bouncing far away, sesame crumbs falling on paper.""",
     lines=[("ECE", 3, "says, pointing with the simit", "O Kaan. Basketbol takımının kaptanı. Herkes ona aşık, o kimseye.")],
     end="Deniz looking away from where Ece points.")

clip(id=15, perde="3 · Teneffüs", fn="Reveal / Character",
     tr="Mert elinde tostla aralarına düşer: \"Yalan. Bana aşık.\" Sonra Deniz'e meydan okur.",
     cam="35mm üçlü → 50mm", ses="Tost kâğıdı hışırtısı, Ece'nin gülüşü.",
     gift="Mizah: Mert'in kim olduğu.",
     refs=["MERT", "ECE", "DENIZ", "BAHCE"],
     body="""0–3s: Medium three-shot, 35mm: Mert drops onto the wall beside them from frame right, a paper-wrapped toast in one hand.
3–6s: Ece rolls her eyes and shoves his shoulder; he nearly drops the toast.
6–10s: Mert turns to Deniz, pushing his glasses up, and challenges her.
Light: dappled midday sun.
Audio: toast paper crinkling, Ece's laugh, courtyard bustle.""",
     lines=[("MERT", 1, "says with a straight face", "Yalan. Bana aşık."),
            ("MERT", 6, "says to Deniz, pushing his glasses up", "Doğum gününü söyle, haftanın hangi günü olduğunu söyleyeyim.")],
     end="Deniz looking at Mert, curious for the first time.")

clip(id=16, perde="3 · Teneffüs", fn="Shift / Impact (küçük)",
     tr="\"On dört Mart.\" Mert: \"Salı. O gün yağmur yağıyordu.\" Ece: \"Nereden biliyorsun?\" — \"Bilmiyorum. Uydurdum.\" Deniz kahkaha atar.",
     cam="85mm Mert yakın → 50mm Deniz", ses="Gitar bir an susar, kahkahayla geri gelir. Deniz'in kahkahası en yüksek ses.",
     gift="Duygu: ilk gerçek kahkaha — Deniz açılıyor.",
     refs=["MERT", "ECE", "DENIZ", "BAHCE"],
     body="""0–2s: Medium shot on Deniz, 50mm, as she answers.
2–5s: Close-up of Mert, 85mm: eyes closed for half a second, fingers twitching as if calculating, then he answers with total confidence.
5–7s: Ece leans in, astonished; Mert shrugs.
7–10s: Medium close-up, 50mm: Deniz bursts out laughing, a real laugh, hand over her mouth, shoulders shaking.
Light: dappled midday sun, a leaf shadow crossing Deniz's face as she laughs.
Audio: the courtyard noise dips; her laugh is the loudest sound in the clip.""",
     lines=[("DENIZ", 0.5, "says", "On dört Mart."),
            ("MERT", 3, "says with total confidence", "Salı. O gün yağmur yağıyordu."),
            ("ECE", 5, "asks, astonished", "Nereden biliyorsun?"),
            ("MERT", 6, "shrugs", "Bilmiyorum. Uydurdum.")],
     end="Deniz mid-laugh, eyes creased shut.")

clip(id=17, perde="3 · Teneffüs", fn="Reaction / Crack",
     tr="Bahçenin öbür ucunda tek başına şut atan Kaan kahkahayı duyar, bakar; top çemberden döner.",
     cam="Uzun lens 50→85mm, sığ alan", ses="Kurgu: gitar kesilir. Çember çınlaması, uzaktan kahkaha.",
     gift="Kırılma: Kaan onu ilk kez gerçekten görüyor.",
     refs=["KAAN", "DENIZ", "BAHCE"],
     body="""0–4s: Wide shot on a long lens across the courtyard, 85mm, shallow focus: Kaan alone at the basketball hoop, shooting; Deniz soft in the background, laughing on the stone wall.
4–7s: Medium close-up of Kaan, 85mm: in the middle of a shot he hears the laugh and his eyes flick toward her.
7–10s: The ball hits the rim and bounces out. He does not chase it; he keeps watching her.
Light: hard midday sun on the court, shade under the tree where she sits.
Audio: the rim clangs at 7s, the ball bounces away, her laugh faint across the yard.""",
     lines=[],
     end="Kaan standing still as the ball rolls out of frame.")

clip(id=18, perde="3 · Teneffüs", fn="Pressure / Reveal",
     tr="Kaan'ın telefonu çalar; tel örgüye gider: \"Baba, antrenmandayım... Tamam dedim.\" Topu yere çarpar. Deniz uzaktan görür.",
     cam="50mm → 85mm hafif elde → Deniz'in yerinden 50mm geniş", ses="Telefon zili, tel örgüde rüzgâr, 8.5. sn'de sert top çarpması.",
     gift="Bilgi: Kaan'ın babasıyla derdi var — sertliğin sebebi.",
     refs=["KAAN", "DENIZ", "BAHCE"],
     body="""0–3s: Medium shot, 50mm: Kaan's phone rings. He looks at the screen and his face closes. He walks to the chain-link fence away from everyone, back to camera.
3–8s: Close-up, 85mm, slight handheld: he speaks low into the phone, then hangs up and presses the phone against his forehead for one second.
8–10s: Wide shot from Deniz's place on the wall, 50mm: Kaan slams the ball once, hard, against the ground; Deniz in the soft foreground has turned to watch.
Light: hard sun, the fence throwing a diamond shadow pattern across his face.
Audio: the phone ringing, wind through the chain-link fence, one hard ball slam at 8.5s.""",
     lines=[("KAAN", 3.5, "says low and tight into the phone", "Baba, antrenmandayım... Tamam. Tamam dedim.")],
     end="Deniz watching, Kaan small at the fence.")

# ===== PERDE 4 — GECE (03:00–04:00) — kurgu: tek piyano; 22'de tam sessizlik
clip(id=19, perde="4 · Gece", fn="Establish / Aftermath",
     tr="Alacakaranlık, Kadıköy yokuşu; Deniz tek başına denize iner, vitrinde kendi yansımasına bakıp kaçırır.",
     cam="35mm geniş → 50mm yandan takip", ses="Kurgu: yavaş tek piyano girer. Vapur düdüğü, tramvay zili, martılar.",
     gift="Duygu: günün yorgunluğu, içinde bir kıpırtı.",
     refs=["DENIZ", "SOKAK"],
     body="""0–4s: Wide shot, 35mm: the sloping street at dusk; Deniz walks downhill alone, earbuds in, sketchbook under her arm.
4–8s: Side-on tracking shot at walking pace, 50mm: she passes a shop window, catches her own reflection, and looks away.
8–10s: She stops at the bottom where the sea opens up; a ferry crosses in the distance.
Light: orange-violet sky, cold blue shadows, street lamps flickering on one by one.
Audio: a ferry horn at 8s, a tram bell, gulls, her footsteps.""",
     lines=[],
     end="Deniz in silhouette against the sea.")

clip(id=20, perde="4 · Gece", fn="Establish / Character",
     tr="Taşınma kolileri arasında küçük oda, tek masa lambası; anne seslenir, Deniz kalkmadan çizmeye devam eder.",
     cam="24mm statik → 85mm yakın", ses="Piyano sürer. Kalem çiziği, duvar arkasından TV haberleri, tabak tıkırtısı.",
     gift="Bilgi: yeni bir hayat (koliler) ve tek sığınağı defter.",
     refs=["DENIZ_EV", "ODA"],
     body="""0–3s: Wide shot, 24mm, static: the small bedroom, unopened moving boxes against the wall, the desk lamp the only light; Deniz at the desk in a grey hoodie, hair down, drawing.
3–6s: Her mother calls from another room (voice only, never seen). Deniz answers without looking up.
6–10s: Close-up, 85mm: she does not get up; her pencil keeps moving, the lamp warm on her face, eyes intent.
Light: one warm lamp, deep shadow on the boxes, blue streetlight at the window.
Audio: pencil scratch, a TV news murmur through the wall, plates clattering.""",
     lines=[("ANNE", 3, "calls from another room, off-screen", "Deniz, yemek soğuyor!"),
            ("DENIZ", 5, "answers without looking up", "Geliyorum anne!")],
     end="The pencil still moving.")

clip(id=21, perde="4 · Gece", fn="Detail / Recap",
     tr="Yukarıdan defter: Ece'nin at kuyruğu, Mert'in gözlüğü, pencere, çınar... Eli son sayfada yavaşlar.",
     cam="Tepeden 50mm statik insert", ses="Piyano sürer. Sayfa çevirme, lamba vızıltısı, burundan nefes.",
     gift="Değer: günü onun gözünden görürüz — herkesi çizmiş.",
     refs=["DENIZ_EV", "P_SAYFA", "ODA"],
     body="""0–7s: Top-down insert, 50mm, static over the desk under lamp light: Deniz's ink-stained fingers turn the sketchbook pages one by one: a girl with a high ponytail and a scrunchie laughing; a lanky boy pushing up round glasses; a classroom window with a radiator; the plane tree in the courtyard.
7–10s: Her hand slows before the next page and stops.
Light: a warm lamp pool on the paper, the rest of the desk in darkness.
Audio: paper turning, the lamp's faint hum, her quiet breath through her nose.""",
     lines=[],
     end="Her fingertips paused on the edge of the last page.")

clip(id=22, perde="4 · Gece", fn="Crack",
     tr="Son sayfa: kaşı yarık, yorgun gözlü bir oğlan portresi. Deniz anlar — Kaan'ı çizmiş. Parmağı yara izine dokunup geri çekilir.",
     cam="100mm makro → 85mm çok yavaş yaklaşma", ses="Kurgu: piyano ve TV kesilir — sadece lamba vızıltısı (adlandırılmış sessizlik).",
     gift="Kırılma: kendinden sakladığını görür.",
     refs=["DENIZ_EV", "P_CIZIM", "ODA"],
     body="""0–3s: Insert, 100mm macro: the last page turns over: a detailed pencil portrait of a boy in three-quarter view, a small cut through his left eyebrow, tired eyes.
3–7s: Close-up of Deniz, 85mm, very slow push-in that starts as she recognises him: her breathing stops, her eyes widen a fraction, she swallows.
7–10s: She touches the eyebrow cut in the drawing with one fingertip, then pulls the finger back as if it burned.
Light: the lamp lights the page from below her face; her eyes catch the light.
Audio: silence; the TV murmur cuts out; only the lamp's hum remains.""",
     lines=[],
     end="Her finger hovering just above the drawing.")

clip(id=23, perde="4 · Gece", fn="Shift / Aftermath",
     tr="Sayfayı yırtmaya başlar, bir santimde durur, bırakır. Defteri kapatır: \"Saçmalama Deniz.\" Lambayı söndürür.",
     cam="50mm statik", ses="Kurgu: piyano tek nota geri gelir. Kâğıt yırtılma sesi, lamba düğmesi, uzakta köpek.",
     gift="Duygu: inkâr — ama sayfayı yırtamadı.",
     refs=["DENIZ_EV", "P_CIZIM", "ODA"],
     body="""0–4s: Medium close-up, 50mm, static: she grips the page edge to tear it out; the paper rips one centimetre.
4–6s: She stops. Holds. Lets go.
6–8s: She closes the sketchbook and presses both palms flat on the cover.
8–10s: She switches off the lamp; the room turns dark blue from the streetlight outside.
Light: warm lamp, then only cold blue streetlight.
Audio: the small sound of paper tearing, her whisper, the click of the lamp switch, a dog barking far away.""",
     lines=[("DENIZ", 6.5, "whispers to herself", "Saçmalama Deniz.")],
     end="Her silhouette in blue darkness, both hands on the closed book.")

clip(id=24, perde="4→5 · Ertesi sabah", fn="Pressure / Impact (sessiz)",
     tr="Ertesi sabah, geç kalan Deniz koşar; Ece \"Selin Hoca seni çağırıyor!\" der. Köşeyi dönerken defter açık fermuardan yere kayar; fark etmez.",
     cam="24mm geniş → yer hizasında 35mm", ses="Kurgu: alçak, nabız gibi bir bas girer. Son zil, kalabalık, defterin yere düşüş şaplağı.",
     gift="Gerilim: defter düştü ve kimse bilmiyor.",
     refs=["DENIZ", "ECE", "KORIDOR"],
     body="""0–3s: Wide shot, 24mm: the crowded corridor next morning; Deniz hurries in late, a backpack on one shoulder with its zip half open and the black corner of the sketchbook sticking out.
3–7s: At the far end Ece waves and calls; Deniz breaks into a run.
7–10s: Low angle at floor level, 35mm: as she turns the corner the sketchbook slides out of the open zip and lands flat on the terrazzo. She does not notice and is gone.
Light: cold morning window stripes, hard and bright.
Audio: the last ring of the bell, crowd noise, the soft flat slap of the book hitting the floor.""",
     lines=[("ECE", 3, "calls loudly down the corridor", "Deniz! Selin Hoca seni çağırıyor, çabuk!")],
     end="The sketchbook alone on the floor while feet pass by.")

# ===== PERDE 5 — KORİDOR (04:00–05:00) — kurgu: 25'te bilinçli sessizlik, 28'de piyano notası, 30'da zil → karartma
clip(id=25, perde="5 · Koridor", fn="Pause (darbeden önceki duraklama)",
     tr="Yer hizası: ışık şeridinde yatan defter; ayaklar geçer, bir ayakkabı onu döndürür; koridor boşalır. Bir çift ayakkabı yanında durur.",
     cam="Yer hizası 50mm, statik", ses="Kurgu: bas kesilir — adlandırılmış sessizlik. Kalabalık söner, ışık vızıltısı kalır.",
     gift="Nefes tutma: kim bulacak?",
     refs=["P_DEFTER", "KORIDOR"],
     body="""0–6s: Static floor-level shot, 50mm: the black A5 sketchbook lies on the terrazzo in a stripe of window light. Legs of students in grey trousers and pleated skirts pass close in both directions, out of focus; one sneaker clips the book and turns it a few degrees.
6–10s: The corridor empties; the noise drains away; only the stripe of light and the book remain. A pair of white-and-black basketball sneakers under grey trousers steps into frame and stops beside it.
Light: one hard stripe of window light across the book, the rest of the floor in soft shade.
Audio: crowd noise fades to near silence, a distant classroom door closes, the electric hum of the corridor lights.
Only legs and feet are visible in this clip; no faces.""",
     lines=[],
     end="The sneakers stopped beside the sketchbook.")

clip(id=26, perde="5 · Koridor", fn="Reveal",
     tr="Kaan defteri alır. Mert: \"Kimin o?\" Kaan: \"Bilmiyorum.\" Kapağı açar.",
     cam="Alt açı 35mm → 50mm ikili", ses="Boş koridor, kapı arkasından öğretmen sesi, sayfa sesi.",
     gift="Bilgi: Kaan elinde tutuyor.",
     refs=["KAAN", "MERT", "P_DEFTER", "KORIDOR"],
     body="""0–3s: Low angle, 35mm: Kaan's long hand picks the sketchbook up off the floor.
3–7s: Medium two-shot, 50mm: Kaan turns it over in his hands; Mert, beside him, peers at it.
7–10s: Kaan opens the cover; Mert leans in over his arm.
Light: cool morning window stripes, both faces lit from below by the white page as it opens.
Audio: the empty corridor, a teacher's voice through a closed door, the cover opening.""",
     lines=[("MERT", 3.5, "asks", "Kimin o?"),
            ("KAAN", 5, "says, turning it over", "Bilmiyorum.")],
     end="Both faces lit by the open page.")

clip(id=27, perde="5 · Koridor", fn="Detail / Escalation",
     tr="Sayfalar: Ece, sonra Mert. Mert: \"Bu benim! Gözlüğümdeki lekeyi bile çizmiş!\" Kaan gülmez; başparmağı son sayfada.",
     cam="Omuz üstü insert → 50mm", ses="Mert'in yankılanan gülüşü, sayfa çevirme.",
     gift="Mizah + gerilim: herkesi çizmiş... sırada kim var?",
     refs=["KAAN", "MERT", "P_SAYFA", "KORIDOR"],
     body="""0–3s: Over-the-shoulder insert: pages turning: the girl with the ponytail, then the boy with round glasses.
3–7s: Mert jabs a finger at the page, delighted, grinning wide.
7–10s: Medium close-up of Kaan, 50mm: he does not smile; his eyes narrow; his thumb is already on the edge of the next page.
Light: cool window stripes, the paper bright.
Audio: Mert's laugh echoing down the corridor, paper turning.""",
     lines=[("MERT", 3.5, "says, delighted", "Bu benim! Gözlüğümdeki lekeyi bile çizmiş!")],
     end="Kaan's thumb on the edge of the last page.")

clip(id=28, perde="5 · Koridor", fn="PEAK / Impact",
     tr="Son sayfa: Kaan kendi yüzünü görür, kaşındaki yara izine kadar. Her şey durur. Mert: \"Ne var? Kim?\" Kaan defteri hızla kapatır: \"Hiç.\" Defteri göğsüne bastırır — Deniz'in tuttuğu gibi.",
     cam="100mm makro → 85mm kilitli yakın", ses="Kurgu: 22'deki tek piyano notası geri döner. Mert'in sesi düşer, tutulan nefes, kapak şaklaması.",
     gift="Doruk: o da onu görüyor artık.",
     refs=["KAAN", "MERT", "P_CIZIM", "KORIDOR"],
     body="""0–3s: Insert, 100mm macro: the page turns: the pencil portrait of Kaan himself, the cut through the eyebrow drawn exactly, the tired eyes.
3–7s: Close-up of Kaan, 85mm, locked off: everything in his face stops; his lips part; he swallows; his eyes stay on the drawing for a long beat.
7–10s: Mert, out of focus beside him, asks; Kaan snaps the sketchbook shut, too fast, and presses it flat against his chest with both hands.
Light: the page reflects soft light up onto his face; behind him the corridor is darker.
Audio: Mert's chatter drops out, one held breath, the shut cover loud in the quiet.""",
     lines=[("MERT", 7, "asks, puzzled", "Ne var? Kim?"),
            ("KAAN", 8.5, "says too fast", "Hiç.")],
     end="Kaan holding the closed sketchbook flat against his chest, exactly the way Deniz held it at the gate.")

clip(id=29, perde="5 · Koridor", fn="Reveal / Reaction",
     tr="Deniz çantasını karıştırarak köşeyi döner, donar. Koridorun ucunda ışık şeridinde Kaan, elinde onun defteri. Mert geri geri çekilir. Göz göze gelirler.",
     cam="35mm geniş → 85mm POV uzun lens → 85mm yakın", ses="Koşan adımlar aniden durur; sadece ışık vızıltısı.",
     gift="Gerilim: Deniz biliyor ki o gördü.",
     refs=["DENIZ", "KAAN", "MERT", "KORIDOR"],
     body="""0–3s: Wide shot, 35mm, from the end of the corridor: Deniz comes back round the corner fast, digging through her open backpack, face pale.
3–6s: She looks up and stops dead. Reverse shot from her point of view, 85mm long lens, down the corridor: Kaan standing in a stripe of light holding her black sketchbook; Mert slowly backing away, eyebrows up.
6–10s: Close-up of Deniz, 85mm: her hands drop to her sides, her lips part, she stops breathing.
Light: the corridor between them striped with light and shade.
Audio: her running footsteps stop abruptly; then only the hum of the lights.""",
     lines=[],
     end="Their eyes meeting down the length of the corridor.")

clip(id=30, perde="5 · Koridor", fn="Final image / Exit",
     tr="Deniz yaklaşır, elini uzatır. İki el tek defterde; kimse bırakmıyor. Kaan alçak sesle: \"Güzel çiziyorsun.\" Deniz gözlerini kaldırır — zil çalar. KARARTMA.",
     cam="50mm profil ikili → 85mm el insert → 85mm yakın", ses="Kurgu: müzik yok; sessizlik, Kaan'ın alçak sesi, 9. sn'de zil → kesme, siyah.",
     gift="Açık soru: şimdi ne olacak?",
     refs=["DENIZ", "KAAN", "P_DEFTER", "KORIDOR"],
     body="""0–4s: Medium two-shot in profile, 50mm: Deniz walks up to Kaan, stops one step away and holds out her hand. Kaan holds out the sketchbook.
4–7s: Insert, 85mm: both their hands on the black sketchbook, her ink-stained fingers on one side, his on the other; neither lets go.
7–10s: Close-up of Deniz, 85mm: her eyes go up to his. The school bell rings loud at 9s.
Light: a single stripe of window light falls across the sketchbook between them.
Audio: silence, his low voice, then the bell.""",
     lines=[("KAAN", 5, "says quietly, not letting go", "Güzel çiziyorsun.")],
     end="Two hands on one sketchbook as the bell rings.")

# ---------------------------------------------------------------- üretim
SPEAKER_EN = {"DENIZ": "Deniz", "KAAN": "Kaan", "ECE": "Ece", "MERT": "Mert", "SELIN": "Selin", "ANNE": "Deniz's mother (off-screen)"}


def ref_block(refs):
    out = []
    for i, r in enumerate(refs, 1):
        if r in CHAR:
            name = CHAR[r].split(":")[0]
            out.append(f"Image {i} = {name}. Use only this person's face, hair, body and clothes. Ignore the background of the image.")
        elif r in LOC:
            out.append(f"Image {i} = the location: {LOC[r]}. Use only the architecture, layout and light. Ignore any people in it.")
        else:
            out.append(f"Image {i} = {PROP[r]}. Use only this object's look. Ignore its background.")
    return "\n".join(out)


def prompt(c):
    chars = [r for r in c["refs"] if r in CHAR]
    parts = [
        STYLE,
        "References:\n" + ref_block(c["refs"]),
        "Characters (keep exactly):\n" + "\n".join(CHAR[r] for r in chars) if chars else "",
        c["body"].strip(),
    ]
    if c["lines"]:
        d = [f"At {t:g}s {SPEAKER_EN[s]} {how}, in Turkish: \"{txt}\"" for s, t, how, txt in c["lines"]]
        parts.append("Dialogue (Turkish, lip-synced):\n" + "\n".join(d))
    parts.append("Final frame: " + c["end"])
    parts.append(RULES)
    return "\n\n".join(p for p in parts if p)


def tc(i):
    s = (i - 1) * 10
    return f"{s // 60:02d}:{s % 60:02d}"


def main():
    md = []
    md.append(Path(HERE / "bolum01_ust.md").read_text(encoding="utf-8"))
    # çekim listesi
    md.append("## 4. Çekim listesi (30 klip × 10 sn = 5:00)\n")
    md.append("| # | Zaman | Perde | İşlev | Ne oluyor | Kamera | Ses / kurgu | Blok ne veriyor |")
    md.append("|---|---|---|---|---|---|---|---|")
    for c in C:
        md.append(f"| {c['id']:02d} | {tc(c['id'])} | {c['perde']} | {c['fn']} | {c['tr']} | {c['cam']} | {c['ses']} | {c['gift']} |")
    md.append("")
    # promptlar
    md.append("## 5. Klip prompt'ları (Flow → Omni 1.2 Flash, 16:9, 10 sn, 720p)\n")
    md.append("Her kutu kendi başına eksiksizdir: referansları **sırasıyla** yükle, kutuyu olduğu gibi yapıştır.\n")
    for c in C:
        files = ", ".join(f"{i}) `{FILE[r]}`" for i, r in enumerate(c["refs"], 1))
        md.append(f"### Klip {c['id']:02d} — {tc(c['id'])} · {c['fn']}\n")
        md.append(f"**Referans sırası:** {files}  ")
        md.append(f"**Ne oluyor:** {c['tr']}\n")
        md.append("```\n" + prompt(c) + "\n```\n")
        if c["id"] < len(C):
            md.append(f"↳ *Geçiş:* bu klip “{c['end']}” karesiyle biter; Klip {c['id'] + 1:02d} buradan devralır.\n")
    md.append(Path(HERE / "bolum01_alt.md").read_text(encoding="utf-8"))
    (HERE / "bolum01.md").write_text("\n".join(md), encoding="utf-8")

    rep = []
    for c in C:
        for s, t, how, txt in c["lines"]:
            rep.append({"klip": c["id"], "zaman": round((c["id"] - 1) * 10 + t, 2), "karakter": s, "soyleyis": how, "metin": txt})
    (HERE / "bolum01_replikler.json").write_text(json.dumps(rep, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{len(C)} klip, {len(rep)} replik yazıldı.")


if __name__ == "__main__":
    main()
