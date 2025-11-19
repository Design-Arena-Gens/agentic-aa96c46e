'use client';

import { useState } from 'react';
import styles from './page.module.css';

const categories = [
  { id: 'trending', name: '🔥 Trending', icon: '🔥' },
  { id: 'comedy', name: '😂 Komedi', icon: '😂' },
  { id: 'education', name: '📚 Edukatif', icon: '📚' },
  { id: 'tech', name: '🤖 Teknologi AI', icon: '🤖' },
  { id: 'lifestyle', name: '✨ Lifestyle', icon: '✨' },
  { id: 'motivation', name: '💪 Motivasi', icon: '💪' },
];

const viralIdeas = {
  trending: [
    {
      title: "AI Mentransformasi Diri Anda Menjadi Karakter Anime",
      description: "Gunakan AI untuk mengubah foto diri menjadi berbagai gaya anime popular. Tunjukkan before/after yang dramatis.",
      hook: "POV: AI mengubah anda menjadi waifu anime favorit anda...",
      hashtags: "#AIart #AnimeTransformation #AIfilter #ViralTrend",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "Suara AI Menyanyikan Lagu Viral dalam Bahasa Berbeza",
      description: "Gunakan AI voice cloning untuk membuat cover lagu trending dalam pelbagai bahasa atau gaya suara selebriti.",
      hook: "Tunggu sampai dengar AI nyanyi lagu viral ni dalam 5 bahasa berbeza!",
      hashtags: "#AIcover #AIvoice #ViralSong #Multilingual",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "AI Meramal Wajah Bayi Anda dengan Pasangan",
      description: "Upload foto anda dan pasangan, biar AI generate kemungkinan wajah anak masa depan. Reaksi adalah kunci!",
      hook: "Kami bagi AI tengok gambar kami berdua... hasilnya SHOCKING!",
      hashtags: "#BabyAI #AIprediction #CoupleGoals #FutureFamily",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "Transformasi Ruang dengan AI Interior Design",
      description: "Snap foto bilik anda yang kosong/lama, gunakan AI untuk tunjukkan design cantik. Before/after selalu viral!",
      hook: "Bilik saya SEBELUM dan LEPAS AI design... tak percaya mata!",
      hashtags: "#AIdesign #HomeDecor #RoomTransformation #InteriorAI",
      viral_score: "⭐⭐⭐⭐"
    },
    {
      title: "AI Menulis Roast untuk Ex Anda",
      description: "Masukkan situasi break up, biar AI generate roast yang lawak dan savage. Comedy gold!",
      hook: "Saya suruh AI roast ex saya... AI ni tak chill langsung 💀",
      hashtags: "#AIroast #SavageAI #ExFiles #AIcomedy",
      viral_score: "⭐⭐⭐⭐⭐"
    }
  ],
  comedy: [
    {
      title: "AI Sebagai Kaunselor Relationship Yang Sarkas",
      description: "Tanya AI pasal masalah relationship anda, edit response AI yang brutal dan lawak sebagai komedi.",
      hook: "Saya tanya AI kenapa crush tak reply... AI attack saya pulak 😭",
      hashtags: "#AIcomedy #RelationshipAdvice #SarcasticAI #Funny",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "AI Translate Cakap Mak Melayu ke Gen-Z",
      description: "Gunakan AI untuk 'translate' ayat-ayat ibu bapa classic kepada slang Gen-Z. Relatable dan lawak!",
      hook: "Bila AI translate cakap mak dari Boomer ke Gen-Z... 💀",
      hashtags: "#GenZ #BoomersvsGenZ #AIcomedy #Malaysian",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "Buat Filter AI Yang Dedah 'Red Flags' Seseorang",
      description: "Filter lawak yang scan muka dan keluarkan 'red flags' random yang absurd tapi funny.",
      hook: "Filter AI ni detect red flags... kenapa result saya banyak sangat ni? 🚩",
      hashtags: "#RedFlags #AIfilter #DatingHumor #Comedy",
      viral_score: "⭐⭐⭐⭐"
    },
    {
      title: "AI Roast Foto Selfie Anda",
      description: "Upload selfie 'terbaik' anda, biar AI analyze dan roast habis-habisan dengan cara lawak.",
      hook: "Saya upload selfie terbaik saya pada AI... AI tak appreciate langsung 😤",
      hashtags: "#AIroast #SelfieRoast #AIcomedy #SelfLove",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "AI Menulis Script Drama Melayu Berdasarkan Situasi Random",
      description: "Bagi AI situasi kehidupan harian, transform jadi script drama Melayu yang over-dramatik.",
      hook: "AI tulis drama Melayu pasal saya terlambat bangun... KENAPA DRAMA SANGAT?!",
      hashtags: "#DramaMelayu #AIscript #Overdramatic #Malaysian",
      viral_score: "⭐⭐⭐⭐"
    }
  ],
  education: [
    {
      title: "AI Explain Konsep Complex dalam 30 Saat",
      description: "Gunakan AI untuk breakdown topik complicated (quantum physics, blockchain, dll) dalam bahasa mudah dengan visual.",
      hook: "AI explain quantum physics dalam 30 saat... sekarang saya paham!",
      hashtags: "#LearnWithAI #Education #QuickLearning #AIteacher",
      viral_score: "⭐⭐⭐⭐"
    },
    {
      title: "AI Jadikan Sejarah Lebih Menarik dengan Story Telling",
      description: "Gunakan AI untuk re-tell peristiwa sejarah dalam format storytelling yang engaging dengan dramatisasi.",
      hook: "Bila AI cerita sejarah macam Netflix series... serius best!",
      hashtags: "#History #AIstorytelling #EducationalContent #LearnTikTok",
      viral_score: "⭐⭐⭐⭐"
    },
    {
      title: "Belajar Bahasa Baru dengan AI Conversation Partner",
      description: "Show conversation dengan AI chatbot untuk practice bahasa baru, tunjukkan progress dalam 7/15/30 hari.",
      hook: "Hari 1 vs Hari 30 belajar Korean dengan AI... hasilnya WOW",
      hashtags: "#LanguageLearning #AItutor #LearnKorean #ProgressVideo",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "AI Analyze Lukisan Terkenal dan Hidden Meanings",
      description: "Gunakan AI untuk analyze artwork famous dan dedahkan detail tersembunyi yang ramai tak perasan.",
      hook: "AI dedahkan 5 rahsia dalam Mona Lisa... yang last tu CREEPY!",
      hashtags: "#ArtHistory #AIanalysis #HiddenDetails #Educational",
      viral_score: "⭐⭐⭐⭐"
    },
    {
      title: "AI Solve Math Problem Step-by-Step dengan Visual",
      description: "Record AI solving math problem complex dengan visualization yang clear dan mudah diikuti.",
      hook: "Math problem yang buat saya give up... AI selesai dalam 1 minit!",
      hashtags: "#MathHelp #AItutor #StudyTok #MathematicsAI",
      viral_score: "⭐⭐⭐⭐"
    }
  ],
  tech: [
    {
      title: "AI Tool Yang Boleh Save 10 Jam Kerja Seminggu",
      description: "Showcase AI tools untuk automation task harian - email, scheduling, data entry, dll. Demo real use case.",
      hook: "AI tools ni save masa saya 10 jam seminggu... GAME CHANGER!",
      hashtags: "#ProductivityHacks #AItools #WorkSmart #Automation",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "Side Hustle Guna AI: RM0 Modal Needed",
      description: "Tutorial bagaimana start side hustle menggunakan free AI tools - content creation, design, coding, dll.",
      hook: "Saya buat RM500 sehari guna AI tool free ni... here's how",
      hashtags: "#SideHustle #AIbusiness #PassiveIncome #MakeMoneyOnline",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "AI vs Human: Challenge Edition",
      description: "Compare speed/quality AI vs human dalam various tasks - drawing, writing, problem solving. Make it competition style.",
      hook: "Saya race dengan AI... siapa menang? (hasilnya mengejutkan)",
      hashtags: "#AIvsHuman #TechChallenge #FutureOfWork #AI",
      viral_score: "⭐⭐⭐⭐"
    },
    {
      title: "Build Full Website dalam 10 Minit Guna AI",
      description: "Time-lapse creation website from scratch using AI code generators. Show final professional result.",
      hook: "10 minit lepas saya tak tahu coding... sekarang saya ada website!",
      hashtags: "#AIcoding #WebDevelopment #NoCode #TechTok",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "AI Tools Yang Ramai Tak Tahu Tapi Super Powerful",
      description: "Curated list of underrated AI tools dengan demo quick untuk setiap satu. Focus pada free/affordable options.",
      hook: "5 AI tools HIDDEN GEMS yang competitor anda belum tahu...",
      hashtags: "#AItools #ProductivityTools #TechTips #HiddenGems",
      viral_score: "⭐⭐⭐⭐⭐"
    }
  ],
  lifestyle: [
    {
      title: "AI Buat Meal Plan + Grocery List untuk Seminggu",
      description: "Tunjukkan AI create personalized meal plan based on budget/dietary needs, auto-generate shopping list.",
      hook: "AI plan makanan saya seminggu dalam 30 saat... GENIUS!",
      hashtags: "#MealPrep #AIlifestyle #HealthyEating #LifeHacks",
      viral_score: "⭐⭐⭐⭐"
    },
    {
      title: "Style Avatar dengan AI Fashion Advisor",
      description: "Upload outfit atau wardrobe anda, biar AI suggest mix-and-match dan styling tips. Show before/after.",
      hook: "Saya bagi AI style outfit saya... confidence level NAIK!",
      hashtags: "#FashionAI #StyleTips #OutfitIdeas #AIadvisor",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "AI Personal Trainer: 30 Days Transformation",
      description: "Document journey using AI workout planner, show daily routines dan progress check-ins dengan AI feedback.",
      hook: "Hari 1 vs Hari 30 ikut AI workout plan... OMG the results!",
      hashtags: "#FitnessAI #WorkoutMotivation #TransformationJourney #AItrainer",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "AI Analyze Personality Anda dari Instagram Feed",
      description: "Gunakan AI untuk analyze social media behavior dan generate personality report. Share interesting insights.",
      hook: "AI analyze Instagram saya... ternyata personality saya macam ni?!",
      hashtags: "#PersonalityTest #AIanalysis #SelfDiscovery #SocialMedia",
      viral_score: "⭐⭐⭐⭐"
    },
    {
      title: "Budget Planner AI: From Broke to Savings",
      description: "Show real scenario menggunakan AI untuk budget management, track expenses, dan achieve savings goal.",
      hook: "Saya broke bulan lepas... AI tolong saya save RM1000 bulan ni!",
      hashtags: "#BudgetingTips #FinanceAI #SavingMoney #MoneyTok",
      viral_score: "⭐⭐⭐⭐⭐"
    }
  ],
  motivation: [
    {
      title: "AI Motivational Coach untuk Morning Routine",
      description: "Share AI-generated personalized morning affirmations dan motivational quotes. Make it aesthetic with music.",
      hook: "Morning routine saya sekarang... AI ni lebih motivate dari kawan!",
      hashtags: "#MorningMotivation #AIcoach #SelfImprovement #Mindset",
      viral_score: "⭐⭐⭐⭐"
    },
    {
      title: "AI Breakdown Goal Besar kepada Steps Kecil",
      description: "Share bagaimana AI help break down intimidating goals jadi actionable daily tasks. Show real goal achievement.",
      hook: "Goal saya terasa impossible... lepas AI breakdown, ACHIEVABLE!",
      hashtags: "#GoalSetting #AIplanner #Success #Productivity",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "AI Therapist: Mental Health Check-in Harian",
      description: "Document mental health journey with daily AI check-ins, coping strategies suggestions. Focus on positive impact.",
      hook: "30 hari mental health check-in dengan AI... saya rasa lebih baik!",
      hashtags: "#MentalHealth #AItherapy #SelfCare #Wellness",
      viral_score: "⭐⭐⭐⭐"
    },
    {
      title: "Overcoming Procrastination dengan AI Accountability Partner",
      description: "Show real scenario how AI keeps you accountable, sends reminders, dan celebrate small wins dengan anda.",
      hook: "AI ni jadi accountability partner terbaik... dah tak boleh procrastinate!",
      hashtags: "#BeatProcrastination #Accountability #ProductivityAI #GetThingsDone",
      viral_score: "⭐⭐⭐⭐⭐"
    },
    {
      title: "AI Generate Personalized Success Mantra",
      description: "Based on your struggles/goals, AI creates custom mantras dan visualization scripts. Record yourself using them.",
      hook: "AI tulis mantra untuk saya... sekarang saya repeat setiap hari!",
      hashtags: "#Manifestation #SuccessMindset #AIinspiration #PersonalGrowth",
      viral_score: "⭐⭐⭐⭐"
    }
  ]
};

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('trending');
  const [selectedIdea, setSelectedIdea] = useState(null);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>🎬 Generator Idea Video Pendek AI</h1>
        <p className={styles.subtitle}>Dapatkan idea viral untuk TikTok, Instagram Reels & YouTube Shorts</p>
      </header>

      <div className={styles.categories}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`${styles.categoryBtn} ${selectedCategory === cat.id ? styles.active : ''}`}
            onClick={() => {
              setSelectedCategory(cat.id);
              setSelectedIdea(null);
            }}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      <div className={styles.ideasGrid}>
        {viralIdeas[selectedCategory].map((idea, index) => (
          <div
            key={index}
            className={styles.ideaCard}
            onClick={() => setSelectedIdea(idea)}
          >
            <div className={styles.ideaHeader}>
              <h3 className={styles.ideaTitle}>{idea.title}</h3>
              <span className={styles.viralScore}>{idea.viral_score}</span>
            </div>
            <p className={styles.ideaDescription}>{idea.description}</p>
            <div className={styles.ideaFooter}>
              <button className={styles.detailBtn}>Lihat Detail →</button>
            </div>
          </div>
        ))}
      </div>

      {selectedIdea && (
        <div className={styles.modal} onClick={() => setSelectedIdea(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setSelectedIdea(null)}>✕</button>
            <h2 className={styles.modalTitle}>{selectedIdea.title}</h2>
            <div className={styles.modalScore}>
              <span>Potensi Viral: {selectedIdea.viral_score}</span>
            </div>

            <div className={styles.section}>
              <h3>📝 Deskripsi</h3>
              <p>{selectedIdea.description}</p>
            </div>

            <div className={styles.section}>
              <h3>🎣 Hook Opening</h3>
              <div className={styles.hookBox}>
                "{selectedIdea.hook}"
              </div>
            </div>

            <div className={styles.section}>
              <h3>🏷️ Hashtags Dicadangkan</h3>
              <div className={styles.hashtags}>
                {selectedIdea.hashtags}
              </div>
            </div>

            <div className={styles.tips}>
              <h4>💡 Tips Tambahan:</h4>
              <ul>
                <li>Pastikan 3 saat pertama sangat menarik untuk retain viewers</li>
                <li>Gunakan trending audio untuk boost algoritma</li>
                <li>Post pada peak hours (7-9 PM waktu Malaysia)</li>
                <li>Engage dengan comments dalam 1 jam pertama</li>
                <li>Buat series jika content ini perform well</li>
              </ul>
            </div>

            <button className={styles.copyBtn} onClick={() => {
              const text = `${selectedIdea.title}\n\n${selectedIdea.description}\n\nHook: ${selectedIdea.hook}\n\n${selectedIdea.hashtags}`;
              navigator.clipboard.writeText(text);
              alert('Idea berjaya disalin! 📋');
            }}>
              📋 Salin Idea Lengkap
            </button>
          </div>
        </div>
      )}

      <footer className={styles.footer}>
        <p>💡 Klik pada mana-mana idea untuk lihat detail lengkap</p>
        <p className={styles.footerNote}>Tip: Combine beberapa idea untuk create content yang lebih unique!</p>
      </footer>
    </div>
  );
}
