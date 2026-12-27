import { levels, supports } from './lsit';
import { CANON, DAYS, POOL } from './data';
import { rowName, rowOrder } from './logic';
import { SK } from './skills';
import { AppState } from './types';

export interface Guide { target: string; setup: string; move: string; avoid: string }
export const guides: Record<string, Guide> = {};
function add(names: string, target: string, setup: string, move: string, avoid: string) {
  for (const n of names.split('|')) guides[n] = {target, setup, move, avoid};
}
const back = 'Punggung lebar dan bisep', row = 'Punggung tengah, punggung lebar dan bisep';
const press = 'Bahu depan, bahu samping dan trisep', side = 'Bahu samping', rear = 'Bahu belakang dan punggung atas';
const chest = 'Dada, trisep dan bahu depan', legs = 'Paha depan dan bokong', hinge = 'Paha belakang dan bokong';
const core = 'Perut dan otot penstabil tubuh';
add('Pull up|Chin-up',back,'Gantung dengan tangan selebar bahu. Telapak menghadap ke tubuh untuk chin-up, menjauh untuk pull-up.','Tarik siku ke bawah hingga dagu melewati palang, lalu turun perlahan.','Mengayun kaki atau menjulurkan dagu.');
add('Assisted pull-up|Machine pull-up',back,'Pilih beban bantuan dan naik ke bantalan sesuai petunjuk mesin.','Tarik badan ke atas dengan siku menuju rusuk, lalu turunkan terkendali.','Memantulkan bantalan atau melepas pegangan terlalu cepat.');
add('Lat pull|Wide lat pull|Close lat pull|Neutral-grip pulldown|Plate-loaded pulldown',back,'Kunci paha di bantalan. Gunakan pegangan lebar, rapat, atau telapak berhadapan sesuai variasi.','Tarik siku ke rusuk hingga pegangan mendekati dada atas. Kembalikan perlahan.','Menarik ke belakang kepala atau mengayun badan.');
add('Single-arm pulldown',back,'Pegang kabel atas dengan satu tangan dan jaga bahu sejajar.','Tarik siku ke sisi pinggang. Ulur kembali, lalu ganti sisi.','Memutar badan untuk menarik lebih berat.');
add('Band pulldown',back,'Kaitkan karet kuat di atas kepala dan berlutut menghadap kait.','Tarik siku turun ke sisi badan lalu ulur kembali perlahan.','Memakai karet retak atau kait longgar.');
add('Inverted row',row,'Pegang palang stabil dari bawah. Luruskan tubuh dari bahu hingga tumit.','Tarik dada ke palang lalu turunkan badan perlahan.','Pinggul turun atau dagu maju.');
add('Standing cable row|Pulley|Seated cable row|Wide-grip cable row',row,'Hadap kabel dengan kaki bertumpu kuat. Jaga dada terbuka dan punggung netral.','Tarik pegangan ke rusuk sambil mendekatkan tulang belikat. Ulurkan lengan perlahan.','Mengayun pinggang atau mengangkat bahu.');
add('Single-arm cable row',row,'Duduk tegak menghadap kabel. Pegang satu gagang dengan bahu sejajar.','Tarik siku ke belakang, tahan sebentar, lalu ulur dan ganti sisi.','Memutar tubuh mengikuti tangan.');
add('45 roman chair',hinge,'Atur bantalan tepat di bawah lipatan pinggul dan kunci kaki.','Tekuk pinggul untuk turun, lalu kencangkan bokong hingga badan lurus.','Melentingkan punggung di atas posisi lurus.');
add('Deadlift',hinge+' serta punggung','Berdiri dengan palang di atas tengah telapak kaki. Tekuk pinggul dan lutut untuk menggenggam palang.','Kencangkan perut, dorong lantai dan berdiri dengan palang dekat kaki. Turun dengan pinggul ke belakang.','Menyentak palang atau membulatkan punggung.');
add('Barbell row|Smith machine row|T-bar row|Landmine row|Dumbbell row',row,'Dorong pinggul ke belakang, lutut sedikit ditekuk. Jaga punggung netral dan beban di bawah bahu.','Tarik beban ke rusuk bawah. Tahan sebentar lalu turunkan tanpa mengubah sudut badan.','Menggerakkan pinggul untuk mengangkat beban.');
add('Chest-supported row|Seal row|Chest-supported machine row',row,'Topang dada pada bangku atau bantalan mesin. Biarkan lengan menjulur ke depan.','Tarik siku ke belakang mendekati rusuk, lalu turunkan beban perlahan.','Mengangkat dada dari bantalan.');
add('Straight-arm pulldown', 'Punggung lebar','Hadap katrol tinggi dan condongkan badan sedikit. Tekuk siku tipis.','Ayun lengan dari bahu ke arah paha, lalu kembali dengan kendali.','Menekuk siku seperti gerakan trisep.');
add('Machine pullover|Cable pullover|Dumbbell pullover','Punggung lebar dan dada','Topang punggung pada bangku atau kursi mesin. Mulai dengan lengan di atas kepala dalam rentang nyaman.','Bawa lengan melengkung ke depan dengan sudut siku tetap, lalu kembali perlahan.','Memaksa bahu terlalu jauh atau mengangkat rusuk.');
add('Reverse fly|Bent-over dumbbell fly',rear,'Tekuk pinggul, jaga punggung netral dan siku sedikit ditekuk.','Buka lengan ke samping hingga sejajar badan, lalu turunkan perlahan.','Mengayun badan atau menarik siku seperti mendayung.');
add('Face pull',rear,'Atur tali setinggi wajah. Pegang kedua ujungnya dan mundur sedikit.','Tarik tali ke wajah sambil membuka tangan ke sisi telinga, lalu kembali.','Menarik ke dada atau mendongakkan kepala.');
add('Shoulder press|Machine shoulder press|Seated dumbbell press',press,'Duduk dengan telapak kaki menapak. Posisikan beban setinggi bahu, siku sedikit ke depan.','Dorong beban ke atas, lalu turunkan perlahan hingga posisi awal.','Melengkungkan pinggang atau menekuk pergelangan tangan.');
add('Smith machine press',press,'Atur bangku dan pengaman agar palang turun di depan wajah, setinggi bahu.','Dorong lurus ke atas dan turunkan perlahan dalam rentang nyaman.','Menurunkan palang di belakang kepala.');
add('Standing dumbbell press|Cable shoulder press',press,'Berdiri stabil dengan gagang di bahu, siku di bawah pergelangan. Untuk kabel, pakai katrol bawah.','Kencangkan perut dan dorong ke atas. Turunkan perlahan tanpa bantuan kaki.','Mendorong pinggul ke depan atau mengayun lutut.');
add('Push press',press+' dan paha','Tahan beban di bahu. Tekuk lutut sedikit dengan badan tegak.','Dorong lantai dengan kuat lalu teruskan dorongan lengan ke atas. Turunkan ke bahu terkendali.','Membungkuk saat menekuk lutut.');
add('Landmine press',press,'Hadap ujung palang yang tertambat. Tahan di depan satu bahu.','Dorong serong ke depan atas, kembali ke bahu dan ganti sisi.','Memutar pinggul mengikuti palang.');
add('Pike push-up',press,'Tumpu tangan di lantai dan angkat pinggul membentuk huruf V terbalik.','Tekuk siku hingga kepala mendekati lantai di depan tangan. Dorong kembali.','Menumpukan berat pada kepala.');
add('Dumbbell lateral raise|Cable lateral raise|Machine lateral raise|Band lateral raise|Plate side raise',side,'Mulai dengan lengan di samping badan dan siku sedikit ditekuk. Sesuaikan alat agar tahanan terasa dari bawah.','Angkat lengan ke samping hingga setinggi bahu atau batas nyaman. Turunkan perlahan.','Mengangkat bahu ke telinga atau mengayun beban.');
add('Leaning cable raise',side,'Pegang penyangga kokoh dan miringkan badan menjauh dari katrol bawah.','Angkat gagang ke samping dengan siku sedikit ditekuk lalu turunkan terkendali.','Mengubah kemiringan badan tiap repetisi.');
add('Arnold press',press,'Mulai dengan dumbbell di depan bahu dan telapak menghadap wajah.','Putar telapak ke depan sambil menekan ke atas, lalu balik gerakan perlahan.','Memaksa rotasi bahu atau membuka rusuk.');
add('Front raise|Cable front raise|Plate front raise|Band front raise|Incline bench front raise','Bahu depan','Mulai dengan beban di depan paha atau lengan menggantung pada bangku miring.','Angkat lengan ke depan hingga setinggi bahu, lalu turunkan perlahan.','Mengayun pinggul untuk memulai gerak.');
add('Landmine raise','Bahu depan dan samping','Pegang ujung palang yang tertambat di dekat panggul.','Angkat mengikuti lengkung palang ke arah luar sampai batas nyaman. Turunkan perlahan.','Memutar pinggang untuk mengangkat beban.');
add('Reverse pec deck',rear,'Hadap sandaran dan atur kursi agar gagang setinggi bahu.','Buka kedua lengan ke belakang sampai sejajar tubuh, lalu kembali.','Mengangkat dada dari bantalan.');
add('Cable reverse fly|Band pull-apart',rear,'Pegang karet atau kedua kabel silang di depan dada. Pertahankan siku sedikit ditekuk.','Buka lengan ke samping, tahan sebentar, lalu kembali perlahan.','Menekuk siku atau melentingkan badan.');
add('Rope upright row','Bahu samping dan trapezius','Pegang tali dari katrol bawah di depan paha.','Tarik tali dekat badan dengan siku ke samping hingga batas nyaman di bawah bahu. Turunkan perlahan.','Memaksa siku terlalu tinggi saat bahu terasa terjepit.');
add('Chest press|Cable chest press',chest,'Atur pegangan setinggi dada. Tumpukan kaki dan jaga pergelangan lurus.','Dorong pegangan ke depan, rapatkan dada dan kembali perlahan.','Membiarkan bahu maju atau siku melebar berlebihan.');
add('Bench press|Dumbell Bench press|Smith machine bench|Close-grip bench press','Dada dan trisep','Berbaring dengan kaki menapak, belikat stabil dan beban di atas dada. Untuk genggaman rapat, gunakan lebar bahu.','Turunkan beban perlahan ke arah dada, lalu dorong kembali. Gunakan pengaman atau pendamping saat memakai palang.','Memantulkan beban di dada atau mengangkat pinggul.');
add('Incline bench press|Incline dumbbell press|Incline machine press|Incline cable press','Dada atas, bahu depan dan trisep','Atur sandaran miring dan sejajarkan pegangan dengan dada atas.','Dorong ke atas dari dada. Turunkan perlahan dengan siku tetap di bawah pergelangan.','Sandaran terlalu tegak atau pinggul terangkat.');
add('Decline bench press','Dada bagian bawah dan trisep','Kunci kaki di bangku menurun dan gunakan pengaman atau pendamping.','Turunkan palang ke dada bawah, lalu dorong kembali dengan terkendali.','Memantulkan palang atau melepas tumpuan kaki.');
add('Floor press|Dumbbell floor press',chest,'Berbaring di lantai dengan lutut ditekuk dan beban di atas dada.','Turunkan hingga lengan atas menyentuh lantai dengan lembut. Berhenti sejenak lalu dorong kembali.','Membenturkan siku ke lantai.');
add('Pec fly|Butterfly','Dada','Atur kursi agar siku atau gagang sejajar dada. Sandarkan punggung.','Dekatkan kedua lengan di depan dada lalu buka perlahan sampai batas nyaman.','Memaksa lengan terlalu jauh ke belakang.');
add('Dumbbell fly|Incline dumbbell fly','Dada','Berbaring di bangku datar atau miring sesuai variasi, dumbbell di atas dada dan siku sedikit ditekuk.','Buka lengan membentuk busur, lalu rapatkan kembali di atas dada.','Mengubah sudut siku atau meregangkan bahu terlalu jauh.');
add('Low-to-high cable fly','Dada atas','Pegang dua gagang katrol bawah dengan satu kaki di depan.','Rapatkan tangan menyerong ke atas di depan dada atas, lalu kembali.','Mengangkat bahu atau mengayun badan.');
add('High-to-low cable fly','Dada bagian bawah','Pegang katrol tinggi, maju satu langkah dan tekuk siku sedikit.','Bawa kedua tangan melengkung ke depan bawah, lalu buka kembali perlahan.','Menekuk siku seperti saat menekan beban.');
add('Cross-body cable fly|Band fly','Dada','Pasang kabel atau karet kuat di belakang setinggi dada. Ambil posisi stabil.','Gerakkan lengan melintasi depan dada dengan sudut siku tetap. Kembali perlahan.','Memutar pinggang atau mengangkat bahu.');
add('Chest dip|Dip machine','Dada bawah dan trisep','Pegang palang sejajar atau gagang mesin. Condongkan badan sedikit ke depan.','Tekuk siku dalam rentang nyaman, lalu dorong pegangan ke bawah.','Turun terlalu dalam atau mengangkat bahu.');
add('Incline push-up|Decline push-up|Deficit push-up|Push-up to failure|Band push-up|Weighted push-up',chest,'Jaga tubuh lurus. Gunakan tumpuan stabil untuk variasi tinggi dan pastikan karet atau beban tambahan terpasang aman.','Turunkan dada dengan siku menyerong ke belakang, dorong kembali. Berhenti saat posisi tubuh mulai berubah.','Pinggul turun atau memakai beban yang mudah bergeser.');
add('Abductor','Bokong samping dan panggul luar','Duduk tegak dengan sisi luar paha menempel pada bantalan.','Buka kedua paha, tahan sebentar, lalu tutup perlahan.','Mengayun tubuh untuk menggerakkan bantalan.');
add('Adductor','Paha dalam','Duduk dengan bantalan di sisi dalam paha. Atur bukaan awal yang nyaman.','Rapatkan paha lalu buka kembali dengan kendali.','Melepas beban mendadak atau memaksa bukaan terlalu lebar.');
add('Calves raises|Dumbbell single-leg calf raise|Hack squat single-leg calf raise|Seated calf raise|Smith machine calf raise|Donkey calf raise|Leg press calf raise','Betis','Tumpu pangkal jari kaki pada pijakan stabil. Untuk satu kaki, gunakan pegangan penyeimbang.','Naikkan tumit, tahan sebentar lalu turunkan perlahan melalui pergelangan kaki.','Memantul atau mendorong dengan lutut.');
add('Dumbell squat|Goblet squat|Front squat|Back squat|Smith machine squat|Hack squat|Belt squat',legs,'Buka kaki selebar bahu dan stabilkan beban. Arahkan ujung kaki sedikit keluar.','Tekuk lutut dan pinggul bersamaan, lalu dorong lantai dengan seluruh telapak kaki.','Tumit terangkat atau lutut jatuh ke dalam.');
add('Leg extension','Paha depan','Sejajarkan lutut dengan poros mesin dan letakkan bantalan di atas pergelangan kaki.','Luruskan lutut, tahan sebentar lalu turunkan perlahan.','Menyentak kaki atau mengangkat pinggul dari kursi.');
add('Pistol Squat|Box pistol squat|Assisted pistol squat',legs,'Berdiri satu kaki dan luruskan kaki lain ke depan. Gunakan bangku atau pegangan untuk variasi bantuan.','Turunkan pinggul perlahan sambil menjaga lutut searah jari kaki, lalu berdiri dan ganti sisi.','Tumit terangkat atau kehilangan keseimbangan saat turun.');
add('Seated leg curl|Lying leg curl','Paha belakang','Sejajarkan poros mesin dengan lutut. Posisikan bantalan tepat di atas tumit.','Tekuk lutut untuk membawa tumit mendekati bokong, kemudian ulur dengan kendali.','Mengangkat pinggul atau menyentak bantalan.');
add('Bulgarian split squat',legs,'Letakkan punggung kaki belakang di bangku stabil. Tumpukan berat ke kaki depan.','Turunkan lutut belakang lalu dorong melalui kaki depan untuk berdiri. Ganti sisi.','Mendorong dominan dari kaki belakang.');
add('Walking lunge',legs,'Berdiri tegak lalu ambil satu langkah cukup panjang.','Tekuk kedua lutut, dorong melalui kaki depan dan lanjutkan dengan kaki sebelah.','Langkah terlalu sempit atau lutut depan jatuh ke dalam.');
add('Step-up',legs,'Letakkan seluruh telapak satu kaki di atas bangku yang kokoh.','Dorong lewat kaki di atas bangku, berdiri tegak lalu turun perlahan. Ganti kaki.','Melompat menggunakan kaki bawah.');
add('Leg press',legs,'Sandarkan pinggul dan punggung. Tempatkan kaki di tengah pelat.','Turunkan pelat hingga sebelum pinggul terangkat. Dorong kembali dengan telapak tetap rata.','Mengunci lutut dengan hentakan.');
add('Romanian deadlift|Single-leg RDL|Good morning|Cable pull-through',hinge,'Kencangkan perut, tekuk lutut sedikit dan jaga tulang belakang netral.','Dorong pinggul ke belakang hingga paha belakang teregang, lalu kencangkan bokong untuk berdiri.','Membulatkan punggung atau mengubah gerakan menjadi squat.');
add('Hip thrust','Bokong dan paha belakang','Sandarkan punggung atas pada bangku kokoh, kaki menapak dan beban beralas di panggul.','Dorong pinggul ke atas sampai bahu, pinggul dan lutut segaris. Turun perlahan.','Mendongakkan kepala atau melentingkan pinggang.');
add('Triceps|Bar pushdown|Single-arm cable extension','Trisep','Hadap katrol tinggi dan rapatkan siku di samping badan.','Dorong gagang ke bawah dengan meluruskan siku, lalu naikkan perlahan.','Mengayun bahu atau menggerakkan siku ke depan.');
add('Overhead cable extension|Overhead rope extension','Trisep','Belakangi katrol dan pegang gagang di belakang kepala. Arahkan siku ke depan atas.','Luruskan siku ke atas dan depan lalu tekuk perlahan.','Melebarkan siku atau melengkungkan pinggang.');
add('Skull crusher','Trisep','Berbaring di bangku. Pegang beban ringan di atas bahu dengan lengan atas stabil.','Tekuk siku perlahan ke arah belakang kepala, lalu luruskan kembali.','Menurunkan beban cepat ke wajah.');
add('Bench dip','Trisep','Letakkan tangan di tepi bangku stabil, lutut ditekuk dan pinggul dekat bangku.','Tekuk siku sedikit ke belakang dalam rentang nyaman, lalu dorong kembali.','Memaksa bahu turun terlalu dalam.');
add('Dumbbell kickback','Trisep','Condongkan badan dengan punggung netral. Tahan siku di dekat rusuk.','Luruskan lengan ke belakang lalu tekuk kembali tanpa mengayun.','Menggerakkan lengan atas.');
add('Cable curl|EZ-bar curl|Barbell curl|Dumbbell curl|Incline dumbbell curl|Hammer curl|Cable hammer curl|Reverse curl','Bisep, brakialis dan lengan bawah','Pegang beban dengan pergelangan lurus. Jaga lengan atas stabil.','Tekuk siku untuk mengangkat beban ke arah bahu lalu turunkan perlahan.','Mengayun punggung atau membawa siku jauh ke depan.');
add('Preacher curl|Machine curl','Bisep','Sesuaikan kursi agar lengan atas menempel rata pada bantalan.','Tekuk siku untuk menarik beban lalu turunkan dengan kendali.','Mengangkat siku atau menjatuhkan beban di akhir gerak.');
add('Zottman curl','Bisep dan lengan bawah','Berdiri dengan dumbbell di sisi tubuh dan telapak ke depan.','Tekuk siku. Putar telapak ke bawah di atas, turunkan perlahan lalu putar kembali.','Mengayun badan atau memutar pergelangan dengan hentakan.');
add('Cable crunch','Perut depan','Berlutut menghadap katrol atas dengan tali di sisi kepala.','Dekatkan rusuk ke panggul sambil mengembuskan napas, lalu kembali perlahan.','Menarik tali dengan tangan atau hanya menekuk pinggul.');
add('Dragon flag',core,'Berbaring di bangku stabil dan pegang penyangga di belakang kepala. Gunakan variasi lutut tertekuk dulu.','Bertumpu pada punggung atas, turunkan tubuh sebagai satu garis hanya sejauh bisa dikendalikan.','Menekan leher atau membiarkan pinggang melengkung.');
add('Hanging leg raise','Perut dan fleksor pinggul','Bergantung stabil pada palang dengan bahu aktif.','Angkat kaki sambil menggulung panggul sedikit ke depan. Turun perlahan.','Mengayun tubuh untuk mengangkat kaki.');
add('Ab wheel',core,'Berlutut dengan roda di bawah bahu, perut dan bokong aktif.','Gulirkan roda ke depan hanya sejauh pinggang tetap netral, lalu tarik kembali.','Menjangkau terlalu jauh sampai pinggang turun.');
add('Decline sit-up','Perut dan fleksor pinggul','Kunci kaki pada bangku menurun dan silangkan tangan di dada.','Angkat badan terkendali, lalu turunkan perlahan.','Menarik belakang kepala atau melenting saat naik.');
add('Plank',core,'Posisikan siku di bawah bahu dan tumpu kaki pada ujung jari.','Pertahankan garis lurus kepala hingga tumit sambil bernapas normal.','Menahan napas atau menurunkan pinggul.');

const setup: Record<string,string> = {
  'Hammer curl':'Pegang dumbbell di samping badan dengan telapak saling berhadapan.',
  'Cable hammer curl':'Pegang ujung tali katrol bawah dengan kedua telapak saling berhadapan.',
  'Reverse curl':'Pegang beban dari atas, telapak menghadap ke bawah dan siku dekat rusuk.',
  'Incline dumbbell curl':'Sandarkan punggung pada bangku miring dan biarkan lengan menggantung.',
  'Incline push-up':'Letakkan tangan di bangku stabil, kaki di lantai dan badan lurus.',
  'Decline push-up':'Letakkan kaki di bangku stabil dan tangan di lantai. Jaga pinggul segaris bahu.',
  'Deficit push-up':'Gunakan dua pegangan kokoh setinggi sama. Turun hanya sejauh bahu nyaman.',
  'Band push-up':'Rentangkan karet di punggung atas dan tahan kedua ujung dengan telapak di lantai.',
  'Weighted push-up':'Kenakan rompi beban yang pas dan mulai dari posisi plank tinggi.',
  'Belt squat':'Pasang sabuk mesin di panggul sesuai petunjuk alat. Berdiri di tengah platform, pegangan hanya untuk keseimbangan.',
  'Front squat':'Topang palang di bahu depan dengan siku tinggi dan dada tegak.',
  'Back squat':'Letakkan palang di punggung atas, jauh dari leher. Atur pengaman sebelum mengangkat.',
  'Goblet squat':'Tahan beban di depan dada dengan dua tangan dan siku mengarah ke bawah.',
  'Hack squat':'Tempelkan punggung dan bahu ke bantalan mesin. Posisikan telapak rata di pelat.',
  'Single-leg RDL':'Bertumpu pada satu kaki dengan lutut sedikit ditekuk. Julurkan kaki lain ke belakang saat menunduk.',
  'Good morning':'Topang palang ringan pada punggung atas dan kencangkan perut.',
  'Cable pull-through':'Belakangi katrol bawah. Pegang ujung tali yang lewat di antara kaki.',
};
for (const [n,v] of Object.entries(setup)) guides[n].setup=v;
const skillMoves = [
  'Tumpukan lutut di belakang siku yang ditekuk. Geser berat ke depan sampai kaki terangkat sedikit.',
  'Tumpukan lutut pada lengan atas, lalu luruskan siku secara bertahap sambil menjaga keseimbangan.',
  'Dari tumpuan tangan dengan lutut ditekuk, ayun lutut pendek ke depan dan belakang dengan kendali.',
  'Luruskan lengan, condongkan bahu melewati tangan dan tarik lutut ke dada hingga pinggul terangkat.',
  'Dari tuck planche, ratakan punggung dan buka sudut paha perlahan hingga sekitar siku-siku.',
  'Gunakan palang rendah. Pertahankan lutut terlipat sambil menekuk dan meluruskan siku perlahan.',
  'Dari advanced tuck, luruskan satu kaki ke belakang. Ganti sisi pada set berikutnya.',
  'Rentangkan kedua kaki lurus ke samping dan jaga tubuh sejajar lantai.',
  'Rapatkan kaki lurus, dorong lantai dan tahan tubuh sejajar lantai.',
  'Tangan di lantai, telapak kaki pada dinding. Luruskan tubuh dan aktifkan perut.',
  'Hadap dinding dan naikkan kaki bertahap sambil mendekatkan tangan. Tahan tubuh lurus.',
  'Dari posisi menghadap dinding, lepaskan satu kaki lalu sentuhkan kembali. Ganti sisi.',
  'Geser tekanan ke jari tangan dan lepaskan kedua kaki sebentar. Kembali ke dinding perlahan.',
  'Minta pendamping menahan kaki saat naik lalu mengurangi bantuan secara bertahap.',
  'Dari posisi satu kaki di depan, letakkan tangan di lantai dan ayunkan satu kaki ke atas dengan kendali. Turun bergantian.',
  'Susun bahu, pinggul dan kaki segaris di atas tangan. Atur keseimbangan melalui tekanan ujung jari.',
];
export const pictures: Record<string,string>={};
const skills=[...SK.PLANCHE.steps,...SK.HANDSTAND.steps];
skills.forEach(([n,,,pic],i)=>{
  pictures[n]=pic;
  add(n,'Bahu, trisep dan otot inti','Siapkan area kosong, alas stabil dan pendamping. Gunakan level yang sudah dikuasai.',skillMoves[i],
    i<9?'Menjatuhkan bahu atau memaksa pergelangan yang nyeri.':'Melentingkan pinggang atau naik tanpa menguasai cara turun.');
});
levels.forEach(({name,cue})=>add(name,'Perut, fleksor pinggul, paha depan dan trisep',supports,cue,
  'Bahu naik ke telinga, siku menekuk atau memakai dumbbell yang bisa menggelinding.'));
export const labels:Record<string,string>={
  SHOULDER:'Shoulder · Bahu', CHEST:'Chest · Dada', BACK:'Back · Punggung', LEGS:'Legs · Kaki',
  BICEP:'Biceps · Bisep',TRICEP:'Triceps · Trisep',CORE:'Core · Perut',BALANCE:'Balance · Keseimbangan'
};
export function library(s:AppState) {
  const program=new Map<string,number[]>();
  DAYS.forEach((_,i)=>rowOrder(s,i+1).forEach(j=>{
    const n=CANON(rowName(s,i+1,j));
    const days=program.get(n)||[];
    if(!days.includes(i+1))days.push(i+1);
    program.set(n,days);
  }));
  return Object.keys(labels).map(group=>{
    const names=group==='BALANCE'?[...Object.keys(pictures),...levels.map(l=>l.name)]:Object.keys(POOL[group]);
    const items=names.map(name=>({name,days:program.get(CANON(name))||[]}));
    items.sort((a,b)=>(a.days[0]||8)-(b.days[0]||8));
    return {group,items};
  });
}
