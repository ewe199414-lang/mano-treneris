import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Check,
  Bluetooth,
  Activity,
  Heart,
  Flame,
  Calendar,
  BookOpen,
  User,
  Footprints,
  ExternalLink,
  X,
  RotateCcw,
  Pause,
  Sparkles,
  ShieldAlert,
  TrendingUp,
  Info,
  Gauge,
  Compass,
  Clock
} from 'lucide-react';

const PLANS = {
  beginner: {
    id: 'beginner',
    title: 'PRADEDANČIŲJŲ',
    subtitle: '30 min takelis + 20 min Pamela Reif',
    badge: 'LENGVAS STARTAS',
    color: 'bg-[#F4A6C1]',
    textColor: 'text-[#8E2A52]',
    borderColor: 'border-[#F4A6C1]',
    description:
      'Sukurta saugiam įsitraukimui: 3 dienos skiriamos tik bėgimo takeliui (30 min), o 3 dienos – tik 20 min Pamela Reif treniruotėms be takelio.',
    days: [
      {
        day: 'Pirmadienis',
        focus: 'BĖGIMO TAKELIS • ZONE 2 IŠTVERMĖ',
        kcal: '160–210 Kcal',
        science:
          'Zone 2 pulsas (60–70 % maksimalaus) gerina mitochondrijų tankį ir širdies darbą be per didelio streso nervų sistemai.',
        items: [
          {
            id: 'b-mon-1',
            type: 'treadmill',
            duration: '30 MIN',
            title: 'LENGVAS ĖJIMAS IR LĖTAS BĖGIMAS',
            subtitle: 'Greitis 4.8–6.2 km/h • Įkalnė 1–2 %',
            targetSpeed: 5.5,
            targetIncline: 1.5,
            intervals: [
              { min: '0–5 min', label: 'Apšilimas (4.8 km/h, 1 %)' },
              { min: '5–25 min', label: 'Tolygus tempas (5.5–6.2 km/h, 1.5 %)' },
              { min: '25–30 min', label: 'Atvėsimas (4.5 km/h, 0 %)' }
            ]
          }
        ]
      },
      {
        day: 'Antradienis',
        focus: 'VIRŠUTINĖ KŪNO DALIS • 20 MIN PAMELA',
        kcal: '110–150 Kcal',
        science:
          'Viršutinės nugaros ir pečių stiprinimas kompensuoja sėdimą darbą ir gerina laikyseną be apkrovos kojoms.',
        items: [
          {
            id: 'b-tue-1',
            type: 'video',
            duration: '10 MIN',
            title: 'TONED ARMS - STANDING',
            subtitle: 'Rankos ir pečiai (galima su vandens buteliukais)',
            videoId: 'qpeIfg3kxpE',
            guide: ['Pečiai nuleisti žemyn', 'Kontroliuokite judesį neskubėdami', 'Kvėpuokite tolygiai']
          },
          {
            id: 'b-tue-2',
            type: 'video',
            duration: '10 MIN',
            title: 'BACK TO HEAVEN - SPINE MOBILITY',
            subtitle: 'Nugara ir laikysena',
            videoId: 'RrWEFLUs1vs',
            guide: ['Tempkite stuburą švelniai', 'Jokio aštraus skausmo', 'Atpalaiduokite kaklą']
          }
        ]
      },
      {
        day: 'Trečiadienis',
        focus: 'BĖGIMO TAKELIS • KALNIUKAI (INCLINE)',
        kcal: '180–230 Kcal',
        science:
          'Ėjimas į įkalnę stiprina sėdmenis ir užpakalinę šlaunų dalį bei tausoja kelių sąnarius labiau nei greitas bėgimas plokštumoje.',
        items: [
          {
            id: 'b-wed-1',
            type: 'treadmill',
            duration: '30 MIN',
            title: 'KALNIUKŲ ĖJIMAS SU ĮKALNE',
            subtitle: 'Greitis 4.5–5.2 km/h • Įkalnė 3–6 %',
            targetSpeed: 4.8,
            targetIncline: 4.5,
            intervals: [
              { min: '0–5 min', label: 'Apšilimas (4.5 km/h, 1 %)' },
              { min: '5–15 min', label: 'Vidutinė įkalnė (4.8 km/h, 4 %)' },
              { min: '15–25 min', label: 'Kylanti įkalnė (5.0 km/h, 6 %)' },
              { min: '25–30 min', label: 'Nusileidimas (4.2 km/h, 0 %)' }
            ]
          }
        ]
      },
      {
        day: 'Ketvirtadienis',
        focus: 'APATINĖ KŪNO DALIS • 20 MIN PAMELA',
        kcal: '130–180 Kcal',
        science:
          'Pratimai be šuoliukų saugiai stiprina didžiuosius kojų ir sėdmenų raumenis, gerina gliukozės apykaitą.',
        items: [
          {
            id: 'b-thu-1',
            type: 'video',
            duration: '10 MIN',
            title: 'BEGINNER LEG WORKOUT (WITH BREAKS)',
            subtitle: 'Kojos ir šlaunys su pertraukomis',
            videoId: 'nG69wuXHwxg',
            guide: ['Keliai žiūri pėdų kryptimi', 'Spauskite kulnus į grindis', 'Naudokite pertraukėles atsikvėpti']
          },
          {
            id: 'b-thu-2',
            type: 'video',
            duration: '10 MIN',
            title: 'BOOTY WORKOUT - KNEE FRIENDLY',
            subtitle: 'Sėdmenys be pritūpimų ir šuoliukų',
            videoId: 'ggSfmY8gmO4',
            guide: ['Jauskite sėdmenų įtempimą', 'Neišrieskite apatinės nugaros', 'Judėkite lėtai']
          }
        ]
      },
      {
        day: 'Penktadienis',
        focus: 'BĖGIMO TAKELIS • LENGVI INTERVALAI',
        kcal: '175–225 Kcal',
        science:
          'Trumpas greičio paįvairinimas gerina kraujagyslių elastingumą ir širdies adaptaciją be išsekimo.',
        items: [
          {
            id: 'b-fri-1',
            type: 'treadmill',
            duration: '30 MIN',
            title: 'FARTLEK TEMPO KAITA',
            subtitle: 'Greitis 4.8–7.0 km/h • Įkalnė 1 %',
            targetSpeed: 6.0,
            targetIncline: 1.0,
            intervals: [
              { min: '0–6 min', label: 'Apšilimas (4.8 km/h)' },
              { min: '6–24 min', label: '6 ciklai: 2 min (5.0 km/h) + 1 min (6.8 km/h)' },
              { min: '24–30 min', label: 'Atvėsimas (4.5 km/h)' }
            ]
          }
        ]
      },
      {
        day: 'Šeštadienis',
        focus: 'PILVO PRESAS IR LANKSTUMAS • 20 MIN PAMELA',
        kcal: '95–130 Kcal',
        science:
          'Giliųjų liemens raumenų stiprinimas stabilizuoja stuburą, o tempimas mažina raumenų įtampą po savaitės.',
        items: [
          {
            id: 'b-sat-1',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN BEGINNER AB WORKOUT',
            subtitle: 'Gilusis pilvo presas pradedantiesiems',
            videoId: '1f8yoFFdkcY',
            guide: ['Prispauskite juosmenį prie kilimėlio', 'Iškvėpkite kilimo metu', 'Netempkite kaklo rankomis']
          },
          {
            id: 'b-sat-2',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN FULL BODY STRETCHING',
            subtitle: 'Viso kūno tempimas ir atsipalaidavimas',
            videoId: 'WgzS_rF8ELg',
            guide: ['Laikykite tempimą 20–30 sek.', 'Kvėpuokite giliai per nosį', 'Atpalaiduokite pečius']
          }
        ]
      },
      {
        day: 'Sekmadienis',
        focus: 'POILSIS IR ATSIGAVIMAS',
        kcal: '50–80 Kcal',
        science:
          'Raumenys ir nervų sistema stiprėja poilsio metu – bent viena lengva diena per savaitę būtina ilgalaikiam progresui.',
        items: [
          {
            id: 'b-sun-1',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN SLOW YOGA + BREATHING',
            subtitle: 'Ramus kvėpavimas ir anti-stresas',
            videoId: '0tjssNmUEH4',
            guide: ['Skirkite 10 min tik sau', 'Lėtas iškvėpimas ramina pulsą', 'Pasiruoškite naujai savaitei']
          }
        ]
      }
    ]
  },
  advanced: {
    id: 'advanced',
    title: 'PAŽENGUSIŲJŲ',
    subtitle: '30 min intensyvesnis krūvis visam kūnui',
    badge: 'PILNAS KRŪVIS',
    color: 'bg-[#B39DDB]',
    textColor: 'text-[#3F2A6B]',
    borderColor: 'border-[#B39DDB]',
    description:
      'Subalansuota 30 min programa pažengusiems: 3 galingos bėgimo takelio sesijos ir 3 intensyvios Pamela Reif jėgos bei ištvermės kombinacijos.',
    days: [
      {
        day: 'Pirmadienis',
        focus: 'BĖGIMO TAKELIS • AEROBINIS BĖGIMAS',
        kcal: '250–320 Kcal',
        science:
          'Tolygus 30 min bėgimas gerina širdies išstumiamo kraujo tūrį ir deguonies pasisavinimą (VO2max).',
        items: [
          {
            id: 'a-mon-1',
            type: 'treadmill',
            duration: '30 MIN',
            title: 'TOLYGUS BĖGIMAS (TEMPO RUN)',
            subtitle: 'Greitis 7.5–9.2 km/h • Įkalnė 1.5 %',
            targetSpeed: 8.2,
            targetIncline: 1.5,
            intervals: [
              { min: '0–5 min', label: 'Apšilimas (6.0 km/h, 1 %)' },
              { min: '5–25 min', label: 'Stabilus bėgimas (8.0–9.2 km/h, 1.5 %)' },
              { min: '25–30 min', label: 'Atvėsimas (5.2 km/h, 0 %)' }
            ]
          }
        ]
      },
      {
        day: 'Antradienis',
        focus: 'VIRŠUTINĖ KŪNO DALIS • 30 MIN',
        kcal: '170–220 Kcal',
        science:
          'Rankų, krūtinės ir nugaros raumenų sujungimas į vieną 30 min sesiją užtikrina tolygų viršutinės kūno dalies tonusą.',
        items: [
          {
            id: 'a-tue-1',
            type: 'video',
            duration: '10 MIN',
            title: 'UPPER BODY - BACK, ARMS & CHEST',
            subtitle: 'Kompleksinė viršutinė dalis',
            videoId: 'DHOPWvO3ZcI',
            guide: ['Įtempkite korpusą', 'Pilna judesio amplitudė']
          },
          {
            id: 'a-tue-2',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN ONLY BACK - BODYWEIGHT',
            subtitle: 'Tikslinis nugaros stiprinimas',
            videoId: 'x0UKQEG-mi4',
            guide: ['Suveskite mentes', 'Žiūrėkite į kilimėlį']
          },
          {
            id: 'a-tue-3',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN MADONNA ARM WORKOUT',
            subtitle: 'Rankų ir pečių ištvermė',
            videoId: 'HftkZL89FRM',
            guide: ['Nenuleiskite rankų tarp pratimų', 'Kvėpuokite ritmingai']
          }
        ]
      },
      {
        day: 'Trečiadienis',
        focus: 'BĖGIMO TAKELIS • KALNŲ INTERVALAI',
        kcal: '270–340 Kcal',
        science:
          'Bėgimas ir greitas ėjimas į stačią įkalnę maksimaliai aktyvina sėdmenis ir stiprina širdies raumenį.',
        items: [
          {
            id: 'a-wed-1',
            type: 'treadmill',
            duration: '30 MIN',
            title: 'POWER INCLINE INTERVALS',
            subtitle: 'Greitis 5.8–8.0 km/h • Įkalnė 4–9 %',
            targetSpeed: 6.8,
            targetIncline: 6.5,
            intervals: [
              { min: '0–5 min', label: 'Apšilimas (5.5 km/h, 2 %)' },
              { min: '5–25 min', label: '5x (2 min įkalnė 8 % @ 6.2 km/h + 2 min 3 % @ 7.8 km/h)' },
              { min: '25–30 min', label: 'Atvėsimas (4.8 km/h, 0 %)' }
            ]
          }
        ]
      },
      {
        day: 'Ketvirtadienis',
        focus: 'KOJOS IR SĖDMENYS • 30 MIN',
        kcal: '200–260 Kcal',
        science:
          'Didelių raumenų grupių apkrova palaiko kaulų tankį, hormonų balansą ir funkcinę jėgą.',
        items: [
          {
            id: 'a-thu-1',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN SEXY LEGS',
            subtitle: 'Šlaunys ir blauzdos',
            videoId: 'LAeOJH_OIks',
            guide: ['Laikykite pusiausvyrą', 'Spauskite per visą pėdą']
          },
          {
            id: 'a-thu-2',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN HARD BUT(T) WORTH IT',
            subtitle: 'Intensyvi sėdmenų aktyvacija',
            videoId: 'VkBPozjTZVo',
            guide: ['Sėdmenų viršuje trumpa pauzė', 'Kontroliuokite dubenį']
          },
          {
            id: 'a-thu-3',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN LEG STRETCH',
            subtitle: 'Kojų ir sėdmenų tempimas',
            videoId: 'd-wDxnTPdns',
            guide: ['Atpalaiduokite užpakalinę šlaunį', 'Kvėpuokite lėtai']
          }
        ]
      },
      {
        day: 'Penktadienis',
        focus: 'BĖGIMO TAKELIS • HIIT SPRINTAI',
        kcal: '280–350 Kcal',
        science:
          'Aukšto intensyvumo intervalai per trumpą laiką padidina VO2max ir širdies susitraukimų dažnio variabilumą.',
        items: [
          {
            id: 'a-fri-1',
            type: 'treadmill',
            duration: '30 MIN',
            title: 'HIIT SPRINTŲ PIRAMIDĖ',
            subtitle: 'Greitis 5.5–10.5 km/h • Įkalnė 1 %',
            targetSpeed: 9.5,
            targetIncline: 1.0,
            intervals: [
              { min: '0–6 min', label: 'Apšilimas (5.8 km/h)' },
              { min: '6–24 min', label: '9 ciklai: 1 min greitai (9.5–10.5 km/h) + 1 min ėjimas (5.2 km/h)' },
              { min: '24–30 min', label: 'Atvėsimas (4.5 km/h)' }
            ]
          }
        ]
      },
      {
        day: 'Šeštadienis',
        focus: 'PILVO PRESAS IR ŠOKIO KARDIO • 25 MIN',
        kcal: '190–240 Kcal',
        science:
          'Nuotaiką keliantis ritminis judesys mažina kortizolį, o tiksliniai pilvo pratimai stiprina giliuosius raumenis.',
        items: [
          {
            id: 'a-sat-1',
            type: 'video',
            duration: '15 MIN',
            title: '15 MIN HAPPY DANCE WORKOUT',
            subtitle: 'Nuotaiką keliantis kardio',
            videoId: 'Cw-Wt4xKD2s',
            guide: ['Mėgaukitės muzika', 'Judėkite laisvai']
          },
          {
            id: 'a-sat-2',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN KILLER SIXPACK',
            subtitle: 'Pažengusiųjų pilvo presas',
            videoId: 'vOiP3kfFlrE',
            guide: ['Pilvas įtrauktas', 'Jokio skausmo juosmenyje']
          }
        ]
      },
      {
        day: 'Sekmadienis',
        focus: 'MOBILUMAS IR ATSISTATYMAS',
        kcal: '60–90 Kcal',
        science:
          'Sąnarių amplitudės palaikymas apsaugo nuo perkrovų ir paruošia kūną kitai savaitei.',
        items: [
          {
            id: 'a-sun-1',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN MOBILITY ROUTINE',
            subtitle: 'Gilus tempimas ir sąnarių mobilumas',
            videoId: 'XYgtwAT5h_M',
            guide: ['Nesistenkite per jėgą', 'Lėtas kvėpavimas']
          }
        ]
      }
    ]
  },
  recovery: {
    id: 'recovery',
    title: 'KAI SKAUDA / NUOVARGIS',
    subtitle: '8–10 min švelnus mobilumas be jokio fizinio krūvio',
    badge: 'BE KRŪVIO',
    color: 'bg-[#8FD3C8]',
    textColor: 'text-[#185A52]',
    borderColor: 'border-[#8FD3C8]',
    description:
      'Kineziterapijos principais parengtas planas dienoms, kai skauda nugarą, kaklą, jaučiate raumenų maudimą ar bendrą nuovargį. Jokio bėgimo ar jėgos pratimų.',
    days: [
      {
        day: 'Pirmadienis',
        focus: 'KAKLAS IR PEČIŲ JUOSTA • 8 MIN',
        kcal: '25–40 Kcal',
        science:
          'Švelnus kaklo ir trapecinio raumens tempimas gerina kraujotaką ir mažina įtampos sukeltą maudimą.',
        items: [
          {
            id: 'r-mon-1',
            type: 'video',
            duration: '8 MIN',
            title: '8 MIN UPPER BODY + NECK STRETCH',
            subtitle: 'Kaklo, pečių ir viršutinės nugaros atpalaidavimas',
            videoId: '-KmREab38sQ',
            guide: ['Judėkite tik iki malonaus tempimo ribos', 'Neskubėkite', 'Atpalaiduokite žandikaulį']
          }
        ]
      },
      {
        day: 'Antradienis',
        focus: 'STUBURAS IR JUOSMUO • 10 MIN',
        kcal: '30–45 Kcal',
        science:
          'Segmentinis stuburo judesys maitina tarpslankstelinius diskus ir mažina apatinės nugaros sustingimą.',
        items: [
          {
            id: 'r-tue-1',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN BACK TO HEAVEN',
            subtitle: 'Švelnus stuburo mobilumas be apkrovos',
            videoId: 'RrWEFLUs1vs',
            guide: ['Jei skauda – mažinkite amplitudę', 'Kvėpuokite giliai į šonkaulius']
          }
        ]
      },
      {
        day: 'Trečiadienis',
        focus: 'VISO KŪNO SUSTINGIMO NUĖMIMAS • 10 MIN',
        kcal: '35–50 Kcal',
        science:
          'Lėti, sklandūs sąnarių judesiai mažina raumenų tonusą ir padeda kūnui atsigauti be širdies apkrovos.',
        items: [
          {
            id: 'r-wed-1',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN MOBILITY ROUTINE (ANTI STIFF)',
            subtitle: 'Sustingimo nuėmimas visam kūnui',
            videoId: 'XYgtwAT5h_M',
            guide: ['Jokio skausmo ar tempimo per jėgą', 'Judėkite savo tempu']
          }
        ]
      },
      {
        day: 'Ketvirtadienis',
        focus: 'KOJOS IR DUBUO GULINT • 10 MIN',
        kcal: '30–45 Kcal',
        science:
          'Tempimas gulint visiškai nuima gravitacinę apkrovą nuo kelių, klubų ir stuburo.',
        items: [
          {
            id: 'r-thu-1',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN LEG STRETCH (GULINT)',
            subtitle: 'Švelnus kojų ir sėdmenų atpalaidavimas',
            videoId: 'd-wDxnTPdns',
            guide: ['Pečiai atsipalaidavę ant kilimėlio', 'Iškvėpdami atleiskite įtampą']
          }
        ]
      },
      {
        day: 'Penktadienis',
        focus: 'LIMFOS AKTYVACIJA IR KVĖPAVIMAS • 8 MIN',
        kcal: '25–40 Kcal',
        science:
          'Diafragminis kvėpavimas ir švelnus QiGong judesys mažina uždegiminį foną bei gerina limfos tekėjimą.',
        items: [
          {
            id: 'r-fri-1',
            type: 'video',
            duration: '8 MIN',
            title: '8 MIN PAM’S MORNING ROUTINE (QIGONG)',
            subtitle: 'Kvėpavimas, limfos aktyvacija ir švelnus judesys',
            videoId: 'AaQ2cWPelEY',
            guide: ['Labai švelnūs judesiai', 'Sutelkite dėmesį į ramų kvėpavimą']
          }
        ]
      },
      {
        day: 'Šeštadienis',
        focus: 'NERVŲ SISTEMOS POILSIS • 10 MIN',
        kcal: '20–35 Kcal',
        science:
          'Parasimpatinės nervų sistemos aktyvavimas tiesiogiai mažina skausmo jautrumą ir raumenų spazmus.',
        items: [
          {
            id: 'r-sat-1',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN SLOW YOGA + BREATHING',
            subtitle: 'Lėta joga ir streso mažinimas',
            videoId: '0tjssNmUEH4',
            guide: ['Užsimerkite, jei patogu', 'Nesiekite jokio rezultato – tik ilsėkitės']
          }
        ]
      },
      {
        day: 'Sekmadienis',
        focus: 'VAKARINIS ATSIPALAIDAVIMAS • 10 MIN',
        kcal: '20–35 Kcal',
        science:
          'Kokybiškas miegas yra stipriausias natūralus kūno regeneracijos mechanizmas.',
        items: [
          {
            id: 'r-sun-1',
            type: 'video',
            duration: '10 MIN',
            title: '10 MIN COOL DOWN ROUTINE',
            subtitle: 'Ramus tempimas prieš poilsį',
            videoId: 'QfAY5JsB7qY',
            guide: ['Lėtas tempas', 'Šiltas arbatos puodelis po to']
          }
        ]
      }
    ]
  }
};

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('beginner');
  const [topTab, setTopTab] = useState('workouts'); // 'workouts' | 'science'
  const [bottomTab, setBottomTab] = useState('plan'); // 'plan' | 'treadmill' | 'library'
  const [completedIds, setCompletedIds] = useState({});
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeTreadmillWorkout, setActiveTreadmillWorkout] = useState(null);

  // Treadmill / Bluetooth states
  const [btStatus, setBtStatus] = useState('disconnected'); // disconnected | connecting | connected | simulated
  const [btDeviceName, setBtDeviceName] = useState('');
  const [btError, setBtError] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  const [metrics, setMetrics] = useState({
    speed: 0.0,
    avgSpeed: 0.0,
    incline: 0.0,
    distanceKm: 0.0,
    calories: 0,
    heartRate: 0,
    cadence: 0,
    steps: 0,
    elevationGain: 0
  });

  const speedSamplesRef = useRef([]);

  const currentPlan = PLANS[selectedPlan];

  const toggleComplete = (id, e) => {
    if (e) e.stopPropagation();
    setCompletedIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Timer & simulation loop
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setElapsedSec((prev) => prev + 1);

      if (btStatus === 'simulated' || btStatus === 'disconnected') {
        const baseSpeed = activeTreadmillWorkout?.targetSpeed || 5.6;
        const baseIncline = activeTreadmillWorkout?.targetIncline || 1.5;
        const jitter = (Math.random() - 0.5) * 0.2;
        const currentSpd = Math.max(1.0, Number((baseSpeed + jitter).toFixed(1)));

        speedSamplesRef.current.push(currentSpd);
        const avgSpd =
          speedSamplesRef.current.reduce((a, b) => a + b, 0) / speedSamplesRef.current.length;

        setMetrics((prev) => {
          const distDelta = currentSpd / 3600;
          const newDist = prev.distanceKm + distDelta;
          const calDelta = (currentSpd * 0.95 + baseIncline * 0.35) / 60;
          const stepRate = Math.round(115 + currentSpd * 6.5);
          const elevDelta = distDelta * 1000 * (baseIncline / 100);

          return {
            speed: currentSpd,
            avgSpeed: Number(avgSpd.toFixed(1)),
            incline: baseIncline,
            distanceKm: newDist,
            calories: prev.calories + calDelta,
            heartRate: Math.min(168, Math.round(108 + currentSpd * 4.5 + baseIncline * 1.8)),
            cadence: stepRate,
            steps: prev.steps + Math.round(stepRate / 60),
            elevationGain: prev.elevationGain + elevDelta
          };
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, btStatus, activeTreadmillWorkout]);

  // Parse FTMS Treadmill Data (0x2ACD)
  const handleFtmsNotification = (event) => {
    const value = event.target.value;
    if (!value || value.byteLength < 4) return;

    const flags = value.getUint16(0, true);
    let offset = 2;

    // Bit 0: More Data (0 = Instantaneous Speed present)
    let instSpeed = 0;
    if ((flags & 0x0001) === 0 && offset + 2 <= value.byteLength) {
      instSpeed = value.getUint16(offset, true) * 0.01;
      offset += 2;
    }

    // Bit 1: Average Speed present
    let avgSpeed = instSpeed;
    if ((flags & 0x0002) !== 0 && offset + 2 <= value.byteLength) {
      avgSpeed = value.getUint16(offset, true) * 0.01;
      offset += 2;
    }

    // Bit 2: Total Distance present (uint24 in meters)
    let totalDistKm = null;
    if ((flags & 0x0004) !== 0 && offset + 3 <= value.byteLength) {
      const distMeters =
        value.getUint8(offset) |
        (value.getUint8(offset + 1) << 8) |
        (value.getUint8(offset + 2) << 16);
      totalDistKm = distMeters / 1000;
      offset += 3;
    }

    // Bit 3: Inclination & Ramp Angle Setting present
    let incline = null;
    if ((flags & 0x0008) !== 0 && offset + 4 <= value.byteLength) {
      incline = value.getInt16(offset, true) * 0.1;
      offset += 4;
    }

    // Bit 4: Elevation Gain present
    let elevGain = null;
    if ((flags & 0x0010) !== 0 && offset + 4 <= value.byteLength) {
      elevGain = value.getUint16(offset, true) * 0.1;
      offset += 4;
    }

    // Bit 5: Instantaneous Pace
    if ((flags & 0x0020) !== 0 && offset + 1 <= value.byteLength) {
      offset += 1;
    }

    // Bit 6: Average Pace
    if ((flags & 0x0040) !== 0 && offset + 1 <= value.byteLength) {
      offset += 1;
    }

    // Bit 7: Expended Energy present
    let totalEnergy = null;
    if ((flags & 0x0080) !== 0 && offset + 5 <= value.byteLength) {
      totalEnergy = value.getUint16(offset, true);
      offset += 5;
    }

    // Bit 8: Heart Rate present
    let hr = null;
    if ((flags & 0x0100) !== 0 && offset + 1 <= value.byteLength) {
      hr = value.getUint8(offset);
      offset += 1;
    }

    setMetrics((prev) => ({
      ...prev,
      speed: Number(instSpeed.toFixed(1)),
      avgSpeed: Number(avgSpeed.toFixed(1)),
      distanceKm: totalDistKm !== null ? totalDistKm : prev.distanceKm + instSpeed / 3600,
      incline: incline !== null ? Number(incline.toFixed(1)) : prev.incline,
      elevationGain: elevGain !== null ? elevGain : prev.elevationGain,
      calories: totalEnergy !== null ? totalEnergy : prev.calories,
      heartRate: hr !== null ? hr : prev.heartRate,
      cadence: instSpeed > 0 ? Math.round(115 + instSpeed * 6.5) : 0
    }));
  };

  const connectBluetoothTreadmill = async () => {
    setBtError('');
    if (!navigator.bluetooth) {
      setBtError(
        'Ši naršyklė nepalaiko Web Bluetooth (pvz., iPhone Safari). Naudokite Android Chrome arba įjunkite „Simuliuoti gyvus duomenis“.'
      );
      return;
    }

    try {
      setBtStatus('connecting');
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ services: [0x1826] }],
        optionalServices: [0x1826, 0x180d, 0x180a]
      });

      setBtDeviceName(device.name || 'FTMS Bėgimo Takelis');
      const server = await device.gatt.connect();

      device.addEventListener('gattserverdisconnected', () => {
        setBtStatus('disconnected');
        setIsRunning(false);
      });

      const ftmsService = await server.getPrimaryService(0x1826);
      const treadmillChar = await ftmsService.getCharacteristic(0x2acd);
      await treadmillChar.startNotifications();
      treadmillChar.addEventListener('characteristicvaluechanged', handleFtmsNotification);

      // Optional Heart Rate service
      try {
        const hrService = await server.getPrimaryService(0x180d);
        const hrChar = await hrService.getCharacteristic(0x2a37);
        await hrChar.startNotifications();
        hrChar.addEventListener('characteristicvaluechanged', (e) => {
          const val = e.target.value;
          const flag = val.getUint8(0);
          const hrVal = (flag & 0x01) === 0 ? val.getUint8(1) : val.getUint16(1, true);
          setMetrics((prev) => ({ ...prev, heartRate: hrVal }));
        });
      } catch (_) {
        // HR service optional
      }

      setBtStatus('connected');
      setIsRunning(true);
    } catch (err) {
      setBtStatus('disconnected');
      if (err.name !== 'NotFoundError') {
        setBtError('Nepavyko prisijungti prie takelio: ' + err.message);
      }
    }
  };

  const startSimulatedTreadmill = () => {
    setBtError('');
    setBtStatus('simulated');
    setBtDeviceName('Titan Life S-Line (Simuliacija)');
    setIsRunning(true);
  };

  const resetTreadmillSession = () => {
    setIsRunning(false);
    setElapsedSec(0);
    speedSamplesRef.current = [];
    setMetrics({
      speed: 0.0,
      avgSpeed: 0.0,
      incline: 0.0,
      distanceKm: 0.0,
      calories: 0,
      heartRate: 0,
      cadence: 0,
      steps: 0,
      elevationGain: 0
    });
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const formatPace = (speedKmh) => {
    if (!speedKmh || speedKmh <= 0.2) return '--:--';
    const paceDec = 60 / speedKmh;
    const min = Math.floor(paceDec);
    const sec = Math.round((paceDec - min) * 60);
    return `${min}:${String(sec).padStart(2, '0')}`;
  };

  const openTreadmillItem = (item) => {
    setActiveTreadmillWorkout(item);
    setBottomTab('treadmill');
  };

  const totalWeekItems = currentPlan.days.reduce((acc, d) => acc + d.items.length, 0);
  const completedCount = currentPlan.days.reduce(
    (acc, d) => acc + d.items.filter((i) => completedIds[i.id]).length,
    0
  );

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#2C3440] font-sans pb-24 max-w-md mx-auto shadow-xl border-x border-gray-200">
      {/* TOP HEADER - Pam App Style */}
      <header className="bg-[#8CA3B5] text-white pt-6 pb-5 px-5 relative overflow-hidden">
        {/* Decorative dotted wave */}
        <svg
          className="w-full h-3 opacity-40 mb-2"
          viewBox="0 0 360 12"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 6 Q 30 0, 60 6 T 120 6 T 180 6 T 240 6 T 300 6 T 360 6"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="3 5"
          />
        </svg>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-white/80 font-medium">
              Asmeninis Treneris
            </p>
            <h1 className="text-2xl font-serif tracking-wide text-white">Mano Planas</h1>
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5" />
            <span>
              {completedCount}/{totalWeekItems}
            </span>
          </div>
        </div>
      </header>

      {/* SUB-TABS: TRENIRUOTĖS / MOKSLAS */}
      {bottomTab === 'plan' && (
        <div className="bg-white border-b border-gray-200 grid grid-cols-2 text-xs font-bold tracking-wider">
          <button
            onClick={() => setTopTab('workouts')}
            className={`py-3.5 text-center border-b-2 transition-colors ${
              topTab === 'workouts'
                ? 'border-[#5C7385] text-[#2C3440]'
                : 'border-transparent text-gray-400'
            }`}
          >
            TRENIRUOTĖS
          </button>
          <button
            onClick={() => setTopTab('science')}
            className={`py-3.5 text-center border-b-2 transition-colors ${
              topTab === 'science'
                ? 'border-[#5C7385] text-[#2C3440]'
                : 'border-transparent text-gray-400'
            }`}
          >
            MOKSLAS IR TIKSLAS
          </button>
        </div>
      )}

      {/* MAIN CONTENT: PLAN VIEW */}
      {bottomTab === 'plan' && topTab === 'workouts' && (
        <div>
          {/* HORIZONTAL PLAN SELECTOR BANNERS */}
          <div className="bg-white px-4 pt-4 pb-3 border-b border-gray-100">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                PASIRINKITE PROGRAMOS LYGĮ
              </span>
              <span className="text-[11px] font-semibold text-[#5C7385]">
                Tikslas: Fizinis aktyvumas
              </span>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {Object.values(PLANS).map((plan) => {
                const isSelected = selectedPlan === plan.id;
                return (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`min-w-[215px] rounded-xl p-3.5 text-left transition-all relative overflow-hidden ${
                      plan.color
                    } ${
                      isSelected
                        ? 'ring-2 ring-offset-2 ring-[#5C7385] scale-[1.01] shadow-md'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-white/90 text-[#2C3440] text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                        {plan.badge}
                      </span>
                      {isSelected && (
                        <span className="bg-[#2C3440] text-white p-1 rounded-full">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <div className="bg-white/30 backdrop-blur-xs rounded-lg px-2.5 py-1.5 mb-1.5">
                      <p className="text-white font-extrabold text-sm tracking-wide drop-shadow-xs">
                        {plan.title}
                      </p>
                    </div>
                    <p className="text-[11px] text-white font-medium leading-tight">
                      {plan.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Plan Summary Note */}
            <div className="mt-2 bg-[#F2F5F8] rounded-lg p-2.5 text-xs text-[#4A5568] flex items-start gap-2">
              <Info className="w-4 h-4 text-[#5C7385] shrink-0 mt-0.5" />
              <span>{currentPlan.description}</span>
            </div>
          </div>

          {/* WEEKLY DAYS LIST */}
          <div className="divide-y divide-gray-200">
            {currentPlan.days.map((dayObj) => (
              <section key={dayObj.day} className="bg-white px-4 py-4">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#7A8B99] mb-0.5">
                  {dayObj.focus}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl font-serif text-[#2C3440]">{dayObj.day}</h2>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                    <span className="w-6 h-6 rounded-full bg-[#8CA3B5]/20 text-[#5C7385] flex items-center justify-center">
                      <Flame className="w-3.5 h-3.5" />
                    </span>
                    <span>{dayObj.kcal}</span>
                  </div>
                </div>

                {/* HORIZONTAL CARDS */}
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {dayObj.items.map((item) => {
                    const isDone = !!completedIds[item.id];
                    const isVideo = item.type === 'video';
                    const thumbUrl = isVideo
                      ? `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`
                      : null;

                    return (
                      <div
                        key={item.id}
                        onClick={() =>
                          isVideo ? setActiveVideo(item) : openTreadmillItem(item)
                        }
                        className="w-[185px] shrink-0 bg-[#F9FAFB] rounded-xl border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-all group"
                      >
                        {/* Thumbnail Area */}
                        <div className="relative h-28 bg-[#2C3440] overflow-hidden">
                          {isVideo ? (
                            <img
                              src={thumbUrl}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#5C7385] to-[#2C3440] p-3 flex flex-col justify-between text-white">
                              <div className="flex justify-between items-start">
                                <Activity className="w-6 h-6 text-[#8FD3C8]" />
                                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-bold">
                                  {item.targetSpeed} km/h
                                </span>
                              </div>
                              <div>
                                <p className="text-[11px] text-white/80">Įkalnė {item.targetIncline} %</p>
                                <p className="text-xs font-bold tracking-wide">BĖGIMO TAKELIS</p>
                              </div>
                            </div>
                          )}

                          {/* Duration Badge */}
                          <span className="absolute bottom-2 left-2 bg-[#4A7C7E] text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                            {item.duration}
                          </span>

                          {/* Play icon overlay */}
                          <div className="absolute inset-0 bg-black/15 flex items-center justify-center opacity-90 group-hover:bg-black/30 transition-colors">
                            <div className="w-9 h-9 rounded-full bg-white/90 text-[#2C3440] flex items-center justify-center shadow">
                              <Play className="w-4 h-4 fill-current ml-0.5" />
                            </div>
                          </div>

                          {/* Checkmark Button */}
                          <button
                            onClick={(e) => toggleComplete(item.id, e)}
                            title="Pažymėti kaip atliktą"
                            className={`absolute bottom-2 right-2 w-7 h-7 rounded-full flex items-center justify-center shadow transition-colors ${
                              isDone
                                ? 'bg-[#4CAF50] text-white'
                                : 'bg-white/95 text-gray-400 hover:text-gray-700'
                            }`}
                          >
                            <Check className="w-4 h-4 stroke-[2.5]" />
                          </button>
                        </div>

                        {/* Card Text */}
                        <div className="p-2.5">
                          <h3 className="text-xs font-bold text-[#2C3440] line-clamp-2 leading-snug mb-1">
                            {item.title}
                          </h3>
                          <p className="text-[11px] text-gray-500 line-clamp-2">{item.subtitle}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Science tip */}
                <p className="mt-2.5 text-[11px] text-gray-500 bg-[#F7F8FA] px-2.5 py-1.5 rounded-md border border-gray-100">
                  <strong className="text-[#5C7385]">Kodėl tai veikia:</strong> {dayObj.science}
                </p>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* SCIENCE & METHODOLOGY TAB */}
      {bottomTab === 'plan' && topTab === 'science' && (
        <div className="p-4 space-y-4">
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-xs">
            <h2 className="text-base font-bold text-[#2C3440] mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#8CA3B5]" />
              Kodėl 30 min per dieną yra optimalu?
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed mb-3">
              Pasaulio sveikatos organizacijos (PSO) fizinio aktyvumo gairės rekomenduoja 150–300
              minučių vidutinio intensyvumo aerobinio aktyvumo per savaitę bei bent 2 jėgos
              treniruotes visoms pagrindinėms raumenų grupėms.
            </p>
            <ul className="space-y-2 text-xs text-gray-700">
              <li className="bg-[#F7F8FA] p-2.5 rounded-lg">
                <strong>3x Bėgimo takelis:</strong> Stiprina širdies ir kraujagyslių sistemą,
                gerina deguonies pasisavinimą (VO2max) ir nervų sistemos atsparumą stresui.
              </li>
              <li className="bg-[#F7F8FA] p-2.5 rounded-lg">
                <strong>3x Pamela Reif jėga (20–30 min):</strong> Padalina krūvį į viršutinę
                kūno dalį, kojas/sėdmenis ir pilvo presą, kad raumenys spėtų atsigauti.
              </li>
              <li className="bg-[#F7F8FA] p-2.5 rounded-lg">
                <strong>Planas „Kai skauda / nuovargis“:</strong> Remiasi aktyvaus atsistatymo
                principu – lengvas mobilumas gerina kraujotaką be kortizolio šuolio.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* TREADMILL & BLUETOOTH TAB */}
      {bottomTab === 'treadmill' && (
        <div className="p-4 space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-base font-bold text-[#2C3440]">Bėgimo Takelio Valdymas</h2>
                <p className="text-xs text-gray-500">
                  {activeTreadmillWorkout
                    ? activeTreadmillWorkout.title
                    : 'Laisvas bėgimas arba pasirinkta dienos programa'}
                </p>
              </div>
              <span
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  btStatus === 'connected'
                    ? 'bg-green-100 text-green-700'
                    : btStatus === 'simulated'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {btStatus === 'connected'
                  ? 'BLUETOOTH PRIJUNGTA'
                  : btStatus === 'simulated'
                  ? 'LIVE SIMULIACIJA'
                  : 'NEPRIJUNGTA'}
              </span>
            </div>

            {/* Bluetooth Buttons */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                onClick={connectBluetoothTreadmill}
                className="flex items-center justify-center gap-1.5 bg-[#2C3440] text-white text-xs font-semibold py-2.5 px-3 rounded-xl hover:bg-[#1E242D] transition-colors"
              >
                <Bluetooth className="w-4 h-4 text-[#8FD3C8]" />
                <span>Jungti Bluetooth</span>
              </button>
              <button
                onClick={startSimulatedTreadmill}
                className="flex items-center justify-center gap-1.5 bg-[#EEF3F7] text-[#2C3440] text-xs font-semibold py-2.5 px-3 rounded-xl hover:bg-[#E1E9F0] transition-colors"
              >
                <Activity className="w-4 h-4 text-[#5C7385]" />
                <span>Simuliuoti Live</span>
              </button>
            </div>

            {btDeviceName && (
              <p className="text-[11px] text-center text-[#5C7385] font-medium mb-2">
                Įrenginys: {btDeviceName}
              </p>
            )}

            {btError && (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 text-[11px] p-2.5 rounded-lg mb-3">
                {btError}
              </div>
            )}

            {/* Main Live Timer */}
            <div className="bg-[#2C3440] text-white rounded-2xl p-4 text-center mb-3">
              <p className="text-[11px] uppercase tracking-widest text-white/60 mb-1">
                TRENIRUOTĖS LAIKAS
              </p>
              <p className="text-4xl font-mono font-bold tracking-wider mb-3">
                {formatTime(elapsedSec)}
              </p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className="bg-[#8FD3C8] text-[#185A52] font-bold text-xs px-5 py-2 rounded-full flex items-center gap-1.5"
                >
                  {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isRunning ? 'Pauzė' : 'Pradėti'}</span>
                </button>
                <button
                  onClick={resetTreadmillSession}
                  className="bg-white/15 text-white font-semibold text-xs px-4 py-2 rounded-full flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Iš naujo</span>
                </button>
              </div>
            </div>

            {/* All Live FTMS Metrics Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-[#F7F8FA] p-3 rounded-xl border border-gray-100">
                <div className="flex items-center gap-1.5 text-gray-500 text-[11px] mb-1">
                  <Gauge className="w-3.5 h-3.5 text-[#5C7385]" />
                  <span>Greitis (km/h)</span>
                </div>
                <p className="text-xl font-bold text-[#2C3440]">{metrics.speed.toFixed(1)}</p>
                <p className="text-[10px] text-gray-400">Vid.: {metrics.avgSpeed.toFixed(1)} km/h</p>
              </div>

              <div className="bg-[#F7F8FA] p-3 rounded-xl border border-gray-100">
                <div className="flex items-center gap-1.5 text-gray-500 text-[11px] mb-1">
                  <TrendingUp className="w-3.5 h-3.5 text-[#5C7385]" />
                  <span>Įkalnė (%)</span>
                </div>
                <p className="text-xl font-bold text-[#2C3440]">{metrics.incline.toFixed(1)} %</p>
                <p className="text-[10px] text-gray-400">
                  Pakilimas: {metrics.elevationGain.toFixed(0)} m
                </p>
              </div>

              <div className="bg-[#F7F8FA] p-3 rounded-xl border border-gray-100">
                <div className="flex items-center gap-1.5 text-gray-500 text-[11px] mb-1">
                  <Compass className="w-3.5 h-3.5 text-[#5C7385]" />
                  <span>Atstumas</span>
                </div>
                <p className="text-xl font-bold text-[#2C3440]">
                  {metrics.distanceKm.toFixed(2)} km
                </p>
                <p className="text-[10px] text-gray-400">
                  Tempas: {formatPace(metrics.speed)} min/km
                </p>
              </div>

              <div className="bg-[#F7F8FA] p-3 rounded-xl border border-gray-100">
                <div className="flex items-center gap-1.5 text-gray-500 text-[11px] mb-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500" />
                  <span>Širdies ritmas</span>
                </div>
                <p className="text-xl font-bold text-[#2C3440]">
                  {metrics.heartRate > 0 ? `${metrics.heartRate} BPM` : '--'}
                </p>
                <p className="text-[10px] text-gray-400">
                  {metrics.heartRate > 145
                    ? 'Zona 3–4 (Kardio)'
                    : metrics.heartRate > 0
                    ? 'Zona 2 (Ištvermė)'
                    : 'Laukiama signalo'}
                </p>
              </div>

              <div className="bg-[#F7F8FA] p-3 rounded-xl border border-gray-100">
                <div className="flex items-center gap-1.5 text-gray-500 text-[11px] mb-1">
                  <Flame className="w-3.5 h-3.5 text-orange-500" />
                  <span>Energija</span>
                </div>
                <p className="text-xl font-bold text-[#2C3440]">
                  {Math.round(metrics.calories)} kcal
                </p>
              </div>

              <div className="bg-[#F7F8FA] p-3 rounded-xl border border-gray-100">
                <div className="flex items-center gap-1.5 text-gray-500 text-[11px] mb-1">
                  <Footprints className="w-3.5 h-3.5 text-[#5C7385]" />
                  <span>Žingsniai</span>
                </div>
                <p className="text-xl font-bold text-[#2C3440]">{metrics.steps}</p>
                <p className="text-[10px] text-gray-400">{metrics.cadence} žingsn./min</p>
              </div>
            </div>

            {/* Interval Plan Breakdown */}
            {activeTreadmillWorkout?.intervals && (
              <div className="mt-4 pt-3 border-t border-gray-100">
                <p className="text-xs font-bold text-[#2C3440] mb-2">Treniruotės struktūra:</p>
                <div className="space-y-1.5">
                  {activeTreadmillWorkout.intervals.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs bg-[#F7F8FA] px-3 py-2 rounded-lg"
                    >
                      <span className="font-bold text-[#5C7385]">{step.min}</span>
                      <span className="text-gray-700">{step.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIDEO MODAL */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 bg-[#8CA3B5] text-white">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded">
                  {activeVideo.duration}
                </span>
                <h3 className="text-sm font-bold mt-1">{activeVideo.title}</h3>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-full bg-white/20 hover:bg-white/30"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Responsive YouTube Embed */}
            <div className="aspect-video bg-black w-full">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-4 space-y-3">
              {/* Direct YouTube App fallback link */}
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#FF0000] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-red-700 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Atidaryti tiesiai YouTube programėlėje</span>
              </a>

              {activeVideo.guide && (
                <div className="bg-[#F7F8FA] p-3 rounded-xl border border-gray-100">
                  <p className="text-xs font-bold text-[#2C3440] mb-1.5">Trenerio patarimai:</p>
                  <ul className="space-y-1 text-xs text-gray-600 list-disc pl-4">
                    {activeVideo.guide.map((g, i) => (
                      <li key={i}>{g}</li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                onClick={(e) => {
                  toggleComplete(activeVideo.id, e);
                  setActiveVideo(null);
                }}
                className="w-full bg-[#2C3440] text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4 text-[#8FD3C8]" />
                <span>Pažymėti treniruotę kaip atliktą</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM NAVIGATION */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 grid grid-cols-2 py-2 px-4 z-40">
        <button
          onClick={() => setBottomTab('plan')}
          className={`flex flex-col items-center justify-center py-1 text-xs font-semibold ${
            bottomTab === 'plan' ? 'text-[#2C3440]' : 'text-gray-400'
          }`}
        >
          <Calendar className="w-5 h-5 mb-0.5" />
          <span>Mano Planas</span>
        </button>

        <button
          onClick={() => setBottomTab('treadmill')}
          className={`flex flex-col items-center justify-center py-1 text-xs font-semibold ${
            bottomTab === 'treadmill' ? 'text-[#2C3440]' : 'text-gray-400'
          }`}
        >
          <Activity className="w-5 h-5 mb-0.5" />
          <span>Bėgimo Takelis</span>
        </button>
      </nav>
    </div>
  );
}
