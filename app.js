const $ = id => document.getElementById(id);
const wa = metin => 'https://wa.me/905462882220?text=' + encodeURIComponent(metin);

const ISLER = {
  sigorta: { is: 'sigorta atıyor', img: 'pano', w: 1080, h: 514, alt: "Ayhan Elektrik'in her sigortasını etiketlediği elektrik panosu" },
  yanik: {},
  avize: { is: 'avize takılacak', img: 'avize', w: 720, h: 343, alt: 'Avizesi ve gizli ışığı takılmış salon' },
  diafon: { is: 'diafon çalışmıyor', img: 'diafon', w: 1200, h: 571, alt: 'Apartman girişindeki görüntülü diafon panelinin vidası sökülüyor' },
  baska: { img: 'sarj', w: 720, h: 343, alt: 'Duvara kurulmuş elektrikli araç şarj istasyonu ve sayaç dolabı' },
};
const YERLER = {
  santiye: { ad: 'şantiye', w: 1200, h: 1250, alt: 'Şantiyede lazerle hizalanan elektrik kutuları' },
  dukkan: { ad: 'dükkân', w: 720, h: 575, alt: 'Dükkân tavanında boydan boya çizgi led aydınlatma' },
  fabrika: { ad: 'fabrika', w: 720, h: 740, alt: 'Yeni fabrika binasında Ayhan Elektrik aracı' },
  apartman: { ad: 'apartman', w: 1200, h: 1042, alt: 'Elektrik işleri yapılan yeni apartman blokları' },
};
const resim = (kutu, ad, o) => Object.assign(kutu.querySelector('img'), { src: `img/${ad}.webp`, width: o.w, height: o.h, alt: o.alt });
const secili = ad => document.querySelector(`input[name="${ad}"]:checked`).value;

function mesaj() {
  const k = secili('is');
  const is = k === 'yanik' ? 'yanık kokusu var, acil' : k === 'baska' ? $('m-baska').value.trim() || 'bir elektrik işim var' : ISLER[k].is;
  const mahalle = $('m-mahalle').value.trim();
  return `Merhaba Alaattin usta, ${is}. ` + (k === 'yanik' ? 'Hemen gelebilir misiniz?' : $('m-son').textContent) +
    (mahalle ? ` Mahallem ${mahalle}.` : '');
}
const tazele = () => { $('cubuk-wa').href = wa(mesaj()); };

function isSec() {
  const k = secili('is'), o = ISLER[k], yanik = k === 'yanik';
  $('foto').hidden = $('mesaj').hidden = yanik;
  $('uyari').hidden = $('acil').hidden = !yanik;
  $('m-is').hidden = k === 'baska';
  $('m-baska').hidden = k !== 'baska';
  if (!yanik) { resim($('foto'), o.img, o); $('m-is').textContent = o.is ? o.is + '.' : ''; }
  tazele();
}
function yerSec() {
  const k = secili('yer');
  resim($('yer-foto'), k, YERLER[k]);
  $('kesif').href = wa(`Merhaba Alaattin usta, ${YERLER[k].ad} için elektrik işi var. Keşif için ne zaman görüşebiliriz?`);
}
document.querySelectorAll('input[name="is"]').forEach(i => i.addEventListener('change', isSec));
document.querySelectorAll('input[name="yer"]').forEach(i => i.addEventListener('change', yerSec));
$('mesaj').addEventListener('input', tazele);
$('mesaj').addEventListener('submit', e => { e.preventDefault(); location.href = wa(mesaj()); /* Instagram içi tarayıcı yeni pencereyi engelleyebiliyor */ });

// Yeşil gönder düğmesi görünürken alttaki WhatsApp düğmesi yinelenmesin
new IntersectionObserver(([e]) => { $('cubuk-wa').hidden = e.isIntersecting; }, { rootMargin: '0px 0px -90px' }).observe($('mesaj').querySelector('button'));

const film = $('film'), ac = $('film-ac');
ac.addEventListener('change', () => {
  if (ac.checked) { if (film.ended) film.currentTime = 0; film.play().catch(() => { ac.checked = false; }); }
  else { film.pause(); film.load(); }
});
isSec(); yerSec(); // geri tuşunda tarayıcı eski seçimi hatırlar
