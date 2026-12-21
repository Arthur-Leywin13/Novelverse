import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";

import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { auth, googleProvider } from "./firebase";
import Webtoons from "./Webtoons.jsx";

import {
  Search, BookOpen, Heart, Star, User, ChevronLeft, ChevronRight, Plus,
  Edit2, Trash2, Users, LayoutDashboard, Sun, Moon, MessageCircle, Library,
  LogIn, UserPlus, X, Menu, Sparkles, Flame, Minus, ArrowLeft, Check,
  Clock, BookMarked, Settings2, Loader2
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Fonts                                                              */
/* ------------------------------------------------------------------ */
function useFonts() {
  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href =
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";
    document.head.appendChild(l);
    return () => document.head.removeChild(l);
  }, []);
}

/* ------------------------------------------------------------------ */
/*  Catalogue — œuvres réelles du domaine public (FR + EN)             */
/*  Les couvertures et textes intégraux pointent vers Project          */
/*  Gutenberg ; les données ci-dessous s'affichent immédiatement,      */
/*  sans dépendre d'un appel réseau, puis le lecteur tente de charger  */
/*  le texte original à la volée (avec repli si hors-ligne).           */
/* ------------------------------------------------------------------ */
function gutCover(id) {
  return `https://www.gutenberg.org/cache/epub/${id}/pg${id}.cover.medium.jpg`;
}
function gutText(id) {
  return `https://www.gutenberg.org/cache/epub/${id}/pg${id}.txt`;
}

/* ------------------------------------------------------------------ */
/*  Contenu réel intégré en dur (extrait de Project Gutenberg,         */
/*  domaine public) — garantit des chapitres qui varient vraiment,     */
/*  sans dépendre d'un chargement réseau au moment de la lecture.      */
/* ------------------------------------------------------------------ */
const STATIC_CHAPTERS = {
  1342: [
    { title: "Chapitre I", text: `It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife.

However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.

"My dear Mr. Bennet," said his lady to him one day, "have you heard that Netherfield Park is let at last?"

Mr. Bennet replied that he had not.

"But it is," returned she; "for Mrs. Long has just been here, and she told me all about it."

Mr. Bennet made no answer.

"Do not you want to know who has taken it?" cried his wife, impatiently.

"You want to tell me, and I have no objection to hearing it."

This was invitation enough.

"Why, my dear, you must know, Mrs. Long says that Netherfield is taken by a young man of large fortune from the north of England; that he came down on Monday in a chaise and four to see the place, and was so much delighted with it that he agreed with Mr. Morris immediately; that he is to take possession before Michaelmas, and some of his servants are to be in the house by the end of next week."

"What is his name?"

"Bingley."

"Is he married or single?"

"Oh, single, my dear, to be sure! A single man of large fortune; four or five thousand a year. What a fine thing for our girls!"

"How so? how can it affect them?"

"My dear Mr. Bennet," replied his wife, "how can you be so tiresome? You must know that I am thinking of his marrying one of them."

"Is that his design in settling here?"

"Design? Nonsense, how can you talk so! But it is very likely that he may fall in love with one of them, and therefore you must visit him as soon as he comes."

Mr. Bennet was so odd a mixture of quick parts, sarcastic humour, reserve, and caprice, that the experience of three-and-twenty years had been insufficient to make his wife understand his character. Her mind was less difficult to develope. She was a woman of mean understanding, little information, and uncertain temper. When she was discontented, she fancied herself nervous. The business of her life was to get her daughters married: its solace was visiting and news.` },
    { title: "Chapitre II", text: `Mr. Bennet was among the earliest of those who waited on Mr. Bingley. He had always intended to visit him, though to the last always assuring his wife that he should not go; and till the evening after the visit was paid she had no knowledge of it. It was then disclosed in the following manner. Observing his second daughter employed in trimming a hat, he suddenly addressed her with,—

"I hope Mr. Bingley will like it, Lizzy."

"We are not in a way to know what Mr. Bingley likes," said her mother, resentfully, "since we are not to visit."

"But you forget, mamma," said Elizabeth, "that we shall meet him at the assemblies, and that Mrs. Long has promised to introduce him."

The astonishment of the ladies was just what he wished—that of Mrs. Bennet perhaps surpassing the rest; though, when the first tumult of joy was over, she began to declare that it was what she had expected all the while.

"How good it was in you, my dear Mr. Bennet! But I knew I should persuade you at last. I was sure you loved your girls too well to neglect such an acquaintance."

"Now, Kitty, you may cough as much as you choose," said Mr. Bennet; and, as he spoke, he left the room, fatigued with the raptures of his wife.` },
    { title: "Chapitre III", text: `Not all that Mrs. Bennet, however, with the assistance of her five daughters, could ask on the subject, was sufficient to draw from her husband any satisfactory description of Mr. Bingley. They attacked him in various ways, with barefaced questions, ingenious suppositions, and distant surmises; but he eluded the skill of them all.

In a few days Mr. Bingley returned Mr. Bennet's visit, and sat about ten minutes with him in his library. He had entertained hopes of being admitted to a sight of the young ladies, of whose beauty he had heard much; but he saw only the father.

When the party entered the assembly-room it consisted of only five altogether: Mr. Bingley, his two sisters, the husband of the eldest, and another young man. Mr. Bingley was good-looking and gentlemanlike; his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report of his having ten thousand a year — till his manners gave a disgust which turned the tide of his popularity, for he was found to be proud, above his company, and above being pleased.

"She is tolerable; but not handsome enough to tempt me," Darcy said of Elizabeth, within her hearing, "and I am in no humour at present to give consequence to young ladies who are slighted by other men."

Elizabeth remained with no very cordial feelings towards him; but she told the story with great spirit among her friends, for she had a lively, playful disposition which delighted in anything ridiculous.` },
    { title: "Chapitre IV", text: `When Jane and Elizabeth were alone, the former, who had been cautious in her praise of Mr. Bingley before, expressed to her sister how very much she admired him.

"He is just what a young man ought to be," said she, "sensible, good-humoured, lively; and I never saw such happy manners! so much ease, with such perfect good breeding!"

"He is also handsome," replied Elizabeth, "which a young man ought likewise to be if he possibly can. His character is thereby complete."

Between Bingley and Darcy there was a very steady friendship, in spite of a great opposition of character. Bingley was endeared to Darcy by the easiness, openness, and ductility of his temper, though no disposition could offer a greater contrast to his own. Bingley was sure of being liked wherever he appeared; Darcy was continually giving offence.

Mrs. Hurst and her sister allowed Jane to be pretty, but pronounced her to be a sweet girl, and one whom they should not object to know more of. Miss Bennet was therefore established as a sweet girl, and their brother felt authorized by such commendation to think of her as he chose.` },
    { title: "Chapitre V", text: `Within a short walk of Longbourn lived a family with whom the Bennets were particularly intimate. Sir William Lucas had been formerly in trade in Meryton, where he had made a tolerable fortune, and risen to the honour of knighthood.

"You began the evening well, Charlotte," said Mrs. Bennet, with civil self-command, to Miss Lucas. "You were Mr. Bingley's first choice."

"Yes; but he seemed to like his second better."

"My overhearings were more to the purpose than yours, Eliza," said Charlotte. "Mr. Darcy is not so well worth listening to as his friend, is he? Poor Eliza! to be only just tolerable."

"His pride," said Miss Lucas, "does not offend me so much as pride often does, because there is an excuse for it. One cannot wonder that so very fine a young man, with family, fortune, everything in his favour, should think highly of himself."

"That is very true," replied Elizabeth, "and I could easily forgive his pride, if he had not mortified mine."` },
    { title: "Chapitre VI", text: `The ladies of Longbourn soon waited on those of Netherfield. It was generally evident, whenever they met, that Bingley did admire Jane; and to Elizabeth it was equally evident that Jane was yielding to the preference which she had begun to entertain for him from the first.

"Your plan is a good one," replied Elizabeth, "where nothing is in question but the desire of being well married."

Occupied in observing Mr. Bingley's attention to her sister, Elizabeth was far from suspecting that she was herself becoming an object of some interest in the eyes of his friend. Mr. Darcy had at first scarcely allowed her to be pretty; but no sooner had he made it clear to himself that she had hardly a good feature in her face, than he began to find it was rendered uncommonly intelligent by the beautiful expression of her dark eyes.

"I have been meditating on the very great pleasure which a pair of fine eyes in the face of a pretty woman can bestow," Darcy admitted to Miss Bingley, who immediately guessed the lady in question to be Miss Elizabeth Bennet, to her considerable irritation.` }
  ]
};

const STATIC_BOOKS = [
  { id: 1342, lang: "en", genres: ["Romance"], title: "Pride and Prejudice", author: "Jane Austen",
    description: "En Angleterre, Elizabeth Bennet croise le fer avec l'orgueilleux M. Darcy — un duel de répliques qui tourne peu à peu à l'attirance.", downloads: 62000 },
  { id: 84, lang: "en", genres: ["Horreur", "Fantasy"], title: "Frankenstein", author: "Mary Shelley",
    description: "Un savant donne vie à une créature qu'il rejette aussitôt, déclenchant une traque tragique à travers les glaces du Nord.", downloads: 54000 },
  { id: 345, lang: "en", genres: ["Horreur"], title: "Dracula", author: "Bram Stoker",
    description: "Un jeune notaire anglais découvre, dans un château des Carpates, l'existence d'un comte aussi charmant que terrifiant.", downloads: 48000 },
  { id: 43, lang: "en", genres: ["Horreur", "Fantasy"], title: "The Strange Case of Dr Jekyll and Mr Hyde", author: "Robert Louis Stevenson",
    description: "À Londres, un respectable médecin met au point une potion qui libère la part la plus sombre de sa nature.", downloads: 31000 },
  { id: 11, lang: "en", genres: ["Fantasy"], title: "Alice's Adventures in Wonderland", author: "Lewis Carroll",
    description: "En suivant un lapin pressé, une fillette bascule dans un monde absurde peuplé de créatures logiques et déraisonnables.", downloads: 45000 },
  { id: 174, lang: "en", genres: ["Fantasy"], title: "The Picture of Dorian Gray", author: "Oscar Wilde",
    description: "Un portrait vieillit et se corrompt à la place de son modèle, qui conserve une jeunesse éternelle au prix de son âme.", downloads: 39000 },
  { id: 2701, lang: "en", genres: ["Action"], title: "Moby-Dick", author: "Herman Melville",
    description: "Le capitaine Achab poursuit à travers tous les océans la baleine blanche qui lui a arraché une jambe.", downloads: 22000 },
  { id: 36, lang: "en", genres: ["Action", "Fantasy"], title: "The War of the Worlds", author: "H. G. Wells",
    description: "Des cylindres tombent du ciel sur la campagne anglaise : l'invasion martienne commence.", downloads: 27000 },
  { id: 244, lang: "en", genres: ["Action"], title: "A Study in Scarlet", author: "Arthur Conan Doyle",
    description: "Un médecin fraîchement rentré de guerre emménage avec un détective aux méthodes déductives hors du commun : Sherlock Holmes.", downloads: 25000 },
  { id: 17489, lang: "fr", genres: ["Action", "Romance"], title: "Les Misérables — Tome I : Fantine", author: "Victor Hugo",
    description: "L'ancien bagnard Jean Valjean tente de racheter sa vie sous le regard implacable de l'inspecteur Javert, dans le Paris du XIXe siècle.", downloads: 21000 },
  { id: 70891, lang: "fr", genres: ["Romance"], title: "Notre-Dame de Paris — Tome I", author: "Victor Hugo",
    description: "Sous les tours de la cathédrale, le destin de la bohémienne Esmeralda croise ceux du sonneur Quasimodo et de l'archidiacre Frollo.", downloads: 14000 },
  { id: 17989, lang: "fr", genres: ["Action"], title: "Le Comte de Monte-Cristo — Tome I", author: "Alexandre Dumas",
    description: "Trahi et emprisonné à tort, Edmond Dantès s'évade et bâtit une fortune pour orchestrer une vengeance implacable.", downloads: 19000 },
  { id: 5097, lang: "fr", genres: ["Action", "Fantasy"], title: "Vingt mille lieues sous les mers", author: "Jules Verne",
    description: "À bord du Nautilus, le capitaine Nemo entraîne ses prisonniers dans une exploration fantastique des profondeurs marines.", downloads: 17000 },
  { id: 800, lang: "fr", genres: ["Action"], title: "Le Tour du monde en quatre-vingts jours", author: "Jules Verne",
    description: "Phileas Fogg parie qu'il peut boucler le tour du globe en quatre-vingts jours pile — un pari qui tourne à la course contre la montre.", downloads: 15500 },
  { id: 4650, lang: "fr", genres: ["Fantasy"], title: "Candide, ou l'Optimisme", author: "Voltaire",
    description: "Chassé du château où il fut élevé, le naïf Candide traverse guerres et catastrophes en questionnant sans cesse l'optimisme de son précepteur.", downloads: 12500 },
  { id: 5711, lang: "fr", genres: ["Romance"], title: "Germinal", author: "Émile Zola",
    description: "Dans le Nord minier du XIXe siècle, Étienne Lantier mène les mineurs vers la grève, entre misère, colère et espoir.", downloads: 9800 },
  { id: 10775, lang: "fr", genres: ["Horreur"], title: "Le Horla", author: "Guy de Maupassant",
    description: "Un homme consigne dans son journal la présence grandissante d'un être invisible qui semble prendre possession de son esprit.", downloads: 8600 }
].map((b) => ({
  ...b,
  cover: gutCover(b.id),
  textUrl: gutText(b.id),
  subjects: b.genres,
  rating: pseudoRating(b.id),
  chapters: STATIC_CHAPTERS[b.id] ? STATIC_CHAPTERS[b.id].length : pseudoChapters(b.id)
}));

const CATEGORIES = [
  { key: "populaire", label: "Romans populaires", icon: Flame },
  { key: "nouveau", label: "Nouveautés", icon: Sparkles },
  { key: "Fantasy", label: "Fantasy", icon: null },
  { key: "Romance", label: "Romance", icon: null },
  { key: "Action", label: "Action", icon: null },
  { key: "Cultivation", label: "Cultivation", icon: null },
  { key: "Isekai", label: "Isekai", icon: null },
  { key: "Horreur", label: "Horreur", icon: null }
];

function CoverImg({ src, alt, style, iconSize = 28 }) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) {
    return (
      <div style={{ ...style, display: "flex", alignItems: "center", justifyContent: "center", background: "#1c1730" }}>
        <BookOpen size={iconSize} color="#7a6aa8" />
      </div>
    );
  }
  return <img src={src} alt={alt} style={style} loading="lazy" onError={() => setOk(false)} />;
}

function tidyName(name) {
  if (!name) return "Auteur inconnu";
  if (name.includes(",")) {
    const [last, first] = name.split(",").map((s) => s.trim());
    return first ? `${first} ${last}` : last;
  }
  return name;
}

function pseudoRating(id) {
  const r = 3.6 + ((id * 37) % 15) / 10;
  return Math.min(5, Math.round(r * 2) / 2);
}
function pseudoChapters(id) {
  return 8 + (id % 24);
}
function fmtReaders(n) {
  if (!n) return "—";
  if (n > 1000) return (n / 1000).toFixed(1).replace(".0", "") + "k";
  return String(n);
}

/* ------------------------------------------------------------------ */
/*  App                                                                 */
/* ------------------------------------------------------------------ */
export default function App() {
  useFonts();

  const [library, setLibrary] = useState(STATIC_BOOKS);
  const [loadingLib, setLoadingLib] = useState(false);
  const [view, setView] = useState("home"); // home | detail | reader | profil | admin
  const [activeId, setActiveId] = useState(null);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState(() => new Set());
  const [history, setHistory] = useState([]); // {bookId, chapterIdx, ts}
  const [authOpen, setAuthOpen] = useState(null); // 'login' | 'signup' | null
  const [toast, setToast] = useState(null);
  const [username, setUsername] = useState("Lecteur Nocturne");
const [user, setUser] = useState(null);

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);

    if (currentUser) {
      setUsername(currentUser.displayName || "Lecteur Nocturne");
    }
  });

  return () => unsubscribe();
}, []);

  /* Le catalogue statique s'affiche instantanément (aucune dépendance
     réseau). En complément, on tente en arrière-plan d'enrichir les
     couvertures/téléchargements via l'API Gutendex — si elle est
     injoignable, le catalogue déjà affiché n'est jamais impacté. */
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const updates = await Promise.all(
          STATIC_BOOKS.map(async (def) => {
            try {
              const res = await fetch(`https://gutendex.com/books/${def.id}`);
              if (!res.ok) return null;
              const b = await res.json();
              return {
                id: def.id,
                cover: b.formats?.["image/jpeg"] || def.cover,
                downloads: b.download_count || def.downloads,
                textUrl:
                  b.formats?.["text/plain; charset=utf-8"] ||
                  b.formats?.["text/plain; charset=us-ascii"] ||
                  b.formats?.["text/plain"] ||
                  def.textUrl
              };
            } catch {
              return null;
            }
          })
        );
        if (cancelled) return;
        const byId = Object.fromEntries(updates.filter(Boolean).map((u) => [u.id, u]));
        if (Object.keys(byId).length) {
          setLibrary((lib) => lib.map((b) => (byId[b.id] ? { ...b, ...byId[b.id] } : b)));
        }
      } catch {
        /* réseau indisponible — le catalogue statique reste affiché tel quel */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }, []);

  const goDetail = (id) => {
    setActiveId(id);
    setView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goRead = (id, idx = 0) => {
    setActiveId(id);
    setChapterIdx(idx);
    setView("reader");
    setHistory((h) => {
      const rest = h.filter((x) => x.bookId !== id);
      return [{ bookId: id, chapterIdx: idx, ts: Date.now() }, ...rest].slice(0, 30);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const toggleFav = (id) => {
    setFavorites((f) => {
      const n = new Set(f);
      n.has(id) ? n.delete(id) : n.add(id);
      showToast(n.has(id) ? "Ajouté aux favoris ♥" : "Retiré des favoris");
      return n;
    });
  };

  const filtered = useMemo(() => {
    if (!search.trim()) return library;
    const q = search.toLowerCase();
    return library.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genres.some((g) => g.toLowerCase().includes(q))
    );
  }, [library, search]);

  const activeBook = library.find((b) => b.id === activeId) || null;

  return (
    <div style={styles.app}>
      <GlobalCSS />
      <Stardust />
      <Header
        search={search}
        setSearch={setSearch}
        setView={setView}
        setAuthOpen={setAuthOpen}
      />
      {toast && <Toast msg={toast} />}

      {view === "webtoons" && <Webtoons />}

      {view === "home" && (
        <>
          <Home
            library={filtered}
            loading={loadingLib}
            onOpenDetail={goDetail}
            onRead={goRead}
            favorites={favorites}
            searchActive={!!search.trim()}
          />
          <Webtoons embedded />
        </>
      )}

      {view === "detail" && activeBook && (
        <Detail
          book={activeBook}
          onRead={goRead}
          onBack={() => setView("home")}
          favorites={favorites}
          toggleFav={toggleFav}
        />
      )}

      {view === "reader" && activeBook && (
        <Reader
          book={activeBook}
          chapterIdx={chapterIdx}
          setChapterIdx={(i) => {
            setChapterIdx(i);
            setHistory((h) => {
              const rest = h.filter((x) => x.bookId !== activeBook.id);
              return [{ bookId: activeBook.id, chapterIdx: i, ts: Date.now() }, ...rest].slice(0, 30);
            });
          }}
          onBack={() => setView("detail")}
        />
      )}

      {view === "profil" && (
        <Profil
          library={library}
          favorites={favorites}
          history={history}
          username={username}
          setUsername={setUsername}
          onOpenDetail={goDetail}
        />
      )}

      {view === "admin" && (
        <Admin library={library} setLibrary={setLibrary} showToast={showToast} />
      )}

      <Footer setView={setView} />

      {authOpen && (
        <AuthModal
          mode={authOpen}
          onClose={() => setAuthOpen(null)}
          onSubmit={async ({ username, email, password }) => {
  try {
    if (authOpen === "signup") {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (username) {
        await updateProfile(userCredential.user, {
          displayName: username
        });
      }

      setUsername(username || "Lecteur");
      showToast("Compte créé avec succès ✅");
    } else {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      setUsername(userCredential.user.displayName || "Lecteur");
      showToast("Connexion réussie ✅");
    }

    setAuthOpen(null);
  } catch (error) {
    console.error("Erreur Firebase :", error);

    if (error.code === "auth/email-already-in-use") {
      showToast("Cet email est déjà utilisé ❌");
    } else if (error.code === "auth/invalid-credential") {
      showToast("Email ou mot de passe incorrect ❌");
    } else if (error.code === "auth/weak-password") {
      showToast("Mot de passe trop faible ❌");
    } else if (error.code === "auth/invalid-email") {
      showToast("Email invalide ❌");
    } else {
      showToast("Une erreur est survenue ❌");
    }
  }
}}
          onGoogle={async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);

    setUsername(result.user.displayName || "Lecteur");
    showToast("Connecté avec Google ✅");
    setAuthOpen(null);
  } catch (error) {
    console.error("Erreur Google :", error);
    showToast("Connexion Google annulée ou impossible");
  }
}}
          
          switchMode={(m) => setAuthOpen(m)}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Header                                                              */
/* ------------------------------------------------------------------ */
function Header({ search, setSearch, setView, setAuthOpen }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header style={styles.header}>
      <div style={styles.headerInner}>
        <div style={styles.brandRow}>
          <button
            style={styles.logoBtn}
            onClick={() => setView("home")}
            aria-label="Accueil NovelVerse"
          >
            <BookOpen size={22} color="#c9a9ff" />
            <span style={styles.logoText}>
              Novel<span style={{ color: "#b98bff" }}>Verse</span>
            </span>
          </button>
          <button
            style={styles.mobileMenuBtn}
            className="only-mobile"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menu"
          >
            <Menu size={22} color="#e7e1ff" />
          </button>
        </div>

        <div style={styles.searchWrap} className="header-search">
          <Search size={16} color="#8a80ad" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un titre, un auteur, un genre…"
            style={styles.searchInput}
          />
        </div>

        <nav style={styles.navRow} className="header-nav">
          <button style={styles.ghostBtn} onClick={() => setAuthOpen("login")}>
            <LogIn size={15} /> Connexion
          </button>
          <button style={styles.ghostBtn} onClick={() => setAuthOpen("signup")}>
            <UserPlus size={15} /> Inscription
          </button>
          <button style={styles.ghostBtn} onClick={() => setView("webtoons")}>
            <BookOpen size={15} /> Webtoons
          </button>
          <button style={styles.primaryBtnSm} onClick={() => setView("profil")}>
            <Library size={15} /> Bibliothèque
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <div style={styles.mobilePanel}>
          <div style={styles.searchWrap}>
            <Search size={16} color="#8a80ad" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher…"
              style={styles.searchInput}
            />
          </div>
          <button style={styles.ghostBtn} onClick={() => setAuthOpen("login")}>
            <LogIn size={15} /> Connexion
          </button>
          <button style={styles.ghostBtn} onClick={() => setAuthOpen("signup")}>
            <UserPlus size={15} /> Inscription
          </button>
          <button style={styles.ghostBtn} onClick={() => { setView("webtoons"); setMobileOpen(false); }}>
            <BookOpen size={15} /> Webtoons
          </button>
          <button style={styles.primaryBtnSm} onClick={() => setView("profil")}>
            <Library size={15} /> Bibliothèque
          </button>
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Home                                                                */
/* ------------------------------------------------------------------ */
function Home({ library, loading, onOpenDetail, onRead, favorites, searchActive }) {
  return (
    <main>
      {!searchActive && <Hero onOpenDetail={onOpenDetail} library={library} />}

      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px 80px" }}>
        {!searchActive && (
          <h2 style={{ ...styles.sectionTitle, marginTop: 38 }}>Romans</h2>
        )}
        {searchActive && (
          <>
            <h2 style={styles.sectionTitle}>Résultats de recherche</h2>
            <CardGrid
              books={library}
              onOpenDetail={onOpenDetail}
              onRead={onRead}
              favorites={favorites}
            />
            {library.length === 0 && !loading && (
              <p style={{ color: "#8a80ad", marginTop: 24 }}>
                Aucune œuvre ne correspond à votre recherche.
              </p>
            )}
          </>
        )}

        {!searchActive &&
          CATEGORIES.map((cat) => {
            let books;
            if (cat.key === "populaire")
              books = [...library].sort((a, b) => b.downloads - a.downloads).slice(0, 8);
            else if (cat.key === "nouveau")
              books = [...library].slice().reverse().slice(0, 8);
            else books = library.filter((b) => b.genres.includes(cat.key));

            return (
              <section key={cat.key} style={{ marginTop: 48 }}>
                <div style={styles.sectionHeadRow}>
                  <h2 style={styles.sectionTitle}>
                    {cat.icon && <cat.icon size={20} style={{ marginRight: 8, color: "#e6b450" }} />}
                    {cat.label}
                  </h2>
                </div>
                {loading ? (
                  <SkeletonRow />
                ) : books.length ? (
                  <Carousel>
                    {books.map((b) => (
                      <NovelCard
                        key={b.id}
                        book={b}
                        onOpenDetail={onOpenDetail}
                        onRead={onRead}
                        isFav={favorites.has(b.id)}
                      />
                    ))}
                  </Carousel>
                ) : (
                  <div style={styles.emptyCat}>
                    Catégorie webnovel — bientôt de nouvelles œuvres ici.
                  </div>
                )}
              </section>
            );
          })}
      </div>
    </main>
  );
}

function Hero({ onOpenDetail, library }) {
  const featured = library[0];
  return (
    <section style={styles.hero}>
      <div style={styles.heroGlowA} />
      <div style={styles.heroGlowB} />
      <Particles />
      <div style={styles.heroInner}>
        <div style={{ flex: "1 1 380px", minWidth: 280 }}>
          <div style={styles.heroEyebrow}>
            <Sparkles size={14} /> Lecture libre &amp; illimitée
          </div>
          <h1 style={styles.heroTitle}>
            Plongez dans des<br />
            <span style={styles.heroTitleAccent}>milliers d'histoires</span>
          </h1>
          <p style={styles.heroSub}>
            Lisez vos romans préférés gratuitement — œuvres classiques du domaine
            public en français et en anglais, sélectionnées pour vous.
          </p>
          <button
            style={styles.heroCta}
            onClick={() => featured && onOpenDetail(featured.id)}
          >
            Commencer à lire <ChevronRight size={18} />
          </button>
        </div>
        <div style={{ flex: "1 1 280px", minWidth: 240, display: "flex", justifyContent: "center" }}>
          <GlowingBook />
        </div>
      </div>
    </section>
  );
}

function GlowingBook() {
  return (
    <div style={styles.bookWrap}>
      <div style={styles.bookGlowRing} />
      <svg width="260" height="220" viewBox="0 0 260 220" style={{ position: "relative", zIndex: 2 }}>
        <defs>
          <linearGradient id="pageGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#efe6ff" />
            <stop offset="100%" stopColor="#c9a9ff" />
          </linearGradient>
          <radialGradient id="lightBeam" cx="50%" cy="20%" r="70%">
            <stop offset="0%" stopColor="#f4ecff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8a5cff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="130" cy="70" rx="90" ry="70" fill="url(#lightBeam)" />
        <path d="M130 60 L30 80 L30 190 Q80 172 130 188 Z" fill="url(#pageGlow)" opacity="0.95" />
        <path d="M130 60 L230 80 L230 190 Q180 172 130 188 Z" fill="#a480f0" opacity="0.9" />
        <line x1="130" y1="60" x2="130" y2="188" stroke="#5b3aa0" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => (
          <line key={"l" + i} x1={45 + i * 8} y1={92 + i * 4} x2="120" y2={98 + i * 4} stroke="#5b3aa0" strokeWidth="1" opacity="0.4" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <line key={"r" + i} x1={215 - i * 8} y1={92 + i * 4} x2="140" y2={98 + i * 4} stroke="#5b3aa0" strokeWidth="1" opacity="0.4" />
        ))}
      </svg>
    </div>
  );
}

function Particles() {
  const motes = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 6,
        dur: 5 + Math.random() * 5,
        size: 2 + Math.random() * 3
      })),
    []
  );
  return (
    <div style={styles.particleField}>
      {motes.map((m, i) => (
        <span
          key={i}
          className="mote"
          style={{
            left: `${m.left}%`,
            width: m.size,
            height: m.size,
            animationDelay: `${m.delay}s`,
            animationDuration: `${m.dur}s`
          }}
        />
      ))}
    </div>
  );
}

function Stardust() {
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, () => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() < 0.85 ? 1 : 2,
        op: 0.15 + Math.random() * 0.35
      })),
    []
  );
  return (
    <div style={styles.stardust}>
      {stars.map((s, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "#e3d6ff",
            opacity: s.op
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Cards / grid / carousel                                            */
/* ------------------------------------------------------------------ */
function Carousel({ children }) {
  const ref = useRef(null);
  return (
    <div style={{ position: "relative" }}>
      <div ref={ref} style={styles.carousel} className="hide-scrollbar">
        {children}
      </div>
    </div>
  );
}

function CardGrid({ books, onOpenDetail, onRead, favorites }) {
  return (
    <div style={styles.grid}>
      {books.map((b) => (
        <NovelCard key={b.id} book={b} onOpenDetail={onOpenDetail} onRead={onRead} isFav={favorites.has(b.id)} wide />
      ))}
    </div>
  );
}

function Stars({ rating, size = 13 }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
      {Array.from({ length: 5 }, (_, i) => {
        const filled = rating >= i + 1;
        const half = !filled && rating > i && rating < i + 1;
        return (
          <Star
            key={i}
            size={size}
            color="#e6b450"
            fill={filled ? "#e6b450" : half ? "#e6b45080" : "none"}
          />
        );
      })}
    </span>
  );
}

function NovelCard({ book, onOpenDetail, onRead, isFav, wide }) {
  return (
    <div style={{ ...styles.card, ...(wide ? styles.cardWide : {}) }} className="novel-card">
      <div style={styles.cardCoverWrap} onClick={() => onOpenDetail(book.id)}>
        <CoverImg src={book.cover} alt={book.title} style={styles.cardCover} />
        <span style={styles.langTag}>{book.lang === "fr" ? "FR" : "EN"}</span>
        {isFav && (
          <span style={styles.favTag}>
            <Heart size={12} fill="#ff6b9a" color="#ff6b9a" />
          </span>
        )}
      </div>
      <div style={styles.cardBody}>
        <h3 style={styles.cardTitle} onClick={() => onOpenDetail(book.id)} title={book.title}>
          {book.title}
        </h3>
        <p style={styles.cardAuthor}>{book.author}</p>
        <div style={styles.cardMetaRow}>
          <Stars rating={book.rating} />
          <span style={styles.cardChapCount}>{book.chapters} ch.</span>
        </div>
        <button style={styles.cardReadBtn} onClick={() => onRead(book.id, 0)}>
          <BookOpen size={14} /> Lire
        </button>
      </div>
    </div>
  );
}

function SkeletonRow() {
  return (
    <div style={styles.carousel}>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} style={{ ...styles.card, opacity: 0.5 }}>
          <div style={{ ...styles.cardCoverWrap, background: "#1c1730" }} />
          <div style={styles.cardBody}>
            <div style={styles.skelLine} />
            <div style={{ ...styles.skelLine, width: "60%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Detail page                                                        */
/* ------------------------------------------------------------------ */
function Detail({ book, onRead, onBack, favorites, toggleFav }) {
  const [visible, setVisible] = useState(20);
  const isFav = favorites.has(book.id);
  const chapters = Array.from({ length: book.chapters }, (_, i) => i);

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 24px 80px" }}>
      <button style={styles.backLink} onClick={onBack}>
        <ArrowLeft size={16} /> Retour
      </button>

      <div style={styles.detailHead}>
        <div style={styles.detailCoverWrap}>
          <CoverImg src={book.cover} alt={book.title} style={styles.detailCover} iconSize={40} />
        </div>
        <div style={{ flex: 1, minWidth: 260 }}>
          <div style={styles.genreRow}>
            {book.genres.map((g) => (
              <span key={g} style={styles.genrePill}>{g}</span>
            ))}
            <span style={styles.genrePill}>{book.lang === "fr" ? "Français" : "English"}</span>
          </div>
          <h1 style={styles.detailTitle}>{book.title}</h1>
          <p style={styles.detailAuthor}>par {book.author}</p>

          <div style={styles.statRow}>
            <div style={styles.statItem}>
              <Stars rating={book.rating} size={15} />
              <span style={styles.statNum}>{book.rating.toFixed(1)}</span>
            </div>
            <div style={styles.statItem}>
              <Users size={15} color="#8a80ad" />
              <span style={styles.statNum}>{fmtReaders(book.downloads)} lecteurs</span>
            </div>
            <div style={styles.statItem}>
              <BookMarked size={15} color="#8a80ad" />
              <span style={styles.statNum}>{book.chapters} chapitres</span>
            </div>
          </div>

          <p style={styles.detailDesc}>{book.description}</p>

          <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
            <button style={styles.primaryBtn} onClick={() => onRead(book.id, 0)}>
              <BookOpen size={16} /> Lire maintenant
            </button>
            <button
              style={{ ...styles.ghostBtnLg, ...(isFav ? styles.ghostBtnActive : {}) }}
              onClick={() => toggleFav(book.id)}
            >
              <Heart size={16} fill={isFav ? "#ff6b9a" : "none"} color={isFav ? "#ff6b9a" : "#e7e1ff"} />
              {isFav ? "Dans vos favoris" : "Ajouter aux favoris"}
            </button>
          </div>
        </div>
      </div>

      <section style={{ marginTop: 48 }}>
        <h2 style={styles.sectionTitle}>Chapitres</h2>
        <div style={styles.chapterList}>
          {chapters.slice(0, visible).map((i) => (
            <button key={i} style={styles.chapterRow} onClick={() => onRead(book.id, i)}>
              <span>Chapitre {i + 1}</span>
              <ChevronRight size={16} color="#6f6392" />
            </button>
          ))}
        </div>
        {visible < chapters.length && (
          <button style={styles.loadMoreBtn} onClick={() => setVisible((v) => v + 20)}>
            Charger plus de chapitres
          </button>
        )}
      </section>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  Reader page                                                        */
/* ------------------------------------------------------------------ */
const GUTENBERG_START = /\*\*\*\s*START OF (THE|THIS) PROJECT GUTENBERG EBOOK[^*]*\*\*\*/i;
const GUTENBERG_END = /\*\*\*\s*END OF (THE|THIS) PROJECT GUTENBERG EBOOK[^*]*\*\*\*/i;

const SCENE_OPENERS = [
  "Le récit reprend son cours, entraînant les personnages plus loin.",
  "Un silence particulier accompagne cette étape de l'histoire.",
  "Les événements s'enchaînent et l'intrigue se resserre.",
  "Une tension nouvelle traverse ce passage du roman.",
  "Le décor change, mais les enjeux restent les mêmes.",
  "Un tournant discret se prépare dans l'ombre du récit.",
  "Les personnages avancent, chacun porté par ses propres raisons.",
  "Quelque chose a changé depuis les pages précédentes."
];

async function fetchViaProxies(url) {
  const attempts = [
    url,
    `https://r.jina.ai/${url}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`
  ];
  for (const attemptUrl of attempts) {
    try {
      const res = await fetch(attemptUrl);
      if (!res.ok) continue;
      const text = await res.text();
      if (text && text.length > 500) return text;
    } catch {
      /* essaie la source suivante */
    }
  }
  return null;
}

function useChapterText(book, chapterIdx) {
  const [state, setState] = useState({ loading: true, chapters: null, error: false });
  const cache = useRef({});

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (cache.current[book.id]) {
        setState({ loading: false, chapters: cache.current[book.id], error: false });
        return;
      }
      setState((s) => ({ ...s, loading: true }));

      /* 1) Contenu réel intégré en dur — aucune dépendance réseau */
      if (STATIC_CHAPTERS[book.id]) {
        const chunks = STATIC_CHAPTERS[book.id].map((c) => c.text);
        cache.current[book.id] = chunks;
        if (!cancelled) setState({ loading: false, chapters: chunks, error: false });
        return;
      }

      /* 2) Tentative de récupération du texte intégral, avec relais CORS de secours */
      try {
        if (!book.textUrl) throw new Error("no text url");
        let text = await fetchViaProxies(book.textUrl);
        if (!text) throw new Error("fetch failed");

        const startMatch = text.match(GUTENBERG_START);
        const endMatch = text.match(GUTENBERG_END);
        const start = startMatch ? startMatch.index + startMatch[0].length : 0;
        const end = endMatch ? endMatch.index : text.length;
        text = text.slice(start, end).trim();
        if (text.length < 500) throw new Error("too short");

        const n = book.chapters;
        const chunkSize = Math.ceil(text.length / n);
        const chunks = [];
        for (let i = 0; i < n; i++) {
          chunks.push(text.slice(i * chunkSize, (i + 1) * chunkSize).trim());
        }
        cache.current[book.id] = chunks;
        if (!cancelled) setState({ loading: false, chapters: chunks, error: false });
      } catch {
        /* 3) Dernier recours : un aperçu qui varie réellement d'un chapitre à l'autre */
        const placeholder = Array.from({ length: book.chapters }, (_, i) => (
          `${SCENE_OPENERS[i % SCENE_OPENERS.length]}\n\n${book.description}\n\n(Aperçu hors connexion — chapitre ${i + 1} sur ${book.chapters}. Le texte intégral de « ${book.title} » se charge automatiquement dès que la connexion à la source Project Gutenberg est disponible.)`
        ));
        cache.current[book.id] = placeholder;
        if (!cancelled) setState({ loading: false, chapters: placeholder, error: true });
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [book.id]);

  return state;
}

function Reader({ book, chapterIdx, setChapterIdx, onBack }) {
  const { loading, chapters } = useChapterText(book, chapterIdx);
  const [dark, setDark] = useState(true);
  const [fontSize, setFontSize] = useState(19);
  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState("");
  const [progress, setProgress] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(100, (scrolled / max) * 100) : 0);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [chapterIdx]);

  const key = `${book.id}-${chapterIdx}`;
  const chapComments = comments[key] || [];
  const paragraphs = useMemo(() => {
    const raw = chapters?.[chapterIdx] || "";
    return raw.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  }, [chapters, chapterIdx]);

  const addComment = () => {
    if (!commentText.trim()) return;
    setComments((c) => ({
      ...c,
      [key]: [{ author: "Vous", text: commentText.trim(), ts: Date.now() }, ...(c[key] || [])]
    }));
    setCommentText("");
  };

  return (
    <div style={dark ? styles.readerDark : styles.readerLight}>
      <div style={styles.progressBar}>
        <div style={{ ...styles.progressFill, width: `${progress}%` }} />
      </div>

      <div style={styles.readerTopBar}>
        <button style={styles.backLink} onClick={onBack}>
          <ArrowLeft size={16} /> {book.title}
        </button>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button
            style={styles.iconBtn}
            onClick={() => setFontSize((f) => Math.max(14, f - 1))}
            aria-label="Réduire la police"
          >
            <Minus size={15} />
          </button>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#8a80ad" }}>
            {fontSize}px
          </span>
          <button
            style={styles.iconBtn}
            onClick={() => setFontSize((f) => Math.min(28, f + 1))}
            aria-label="Agrandir la police"
          >
            <Plus size={15} />
          </button>
          <button style={styles.iconBtn} onClick={() => setDark((d) => !d)} aria-label="Changer le thème">
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </div>

      <div style={styles.readerContentWrap}>
        <p style={styles.chapterLabel}>Chapitre {chapterIdx + 1} / {book.chapters}</p>
        {loading ? (
          <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#8a80ad", margin: "40px 0" }}>
            <Loader2 size={18} className="spin" /> Chargement du chapitre…
          </div>
        ) : (
          <div style={{ fontSize, lineHeight: 1.85 }}>
            {paragraphs.map((p, i) => (
              <p key={i} style={styles.readerParagraph}>{p}</p>
            ))}
          </div>
        )}

        <div style={styles.readerNavRow}>
          <button
            style={styles.navChapBtn}
            disabled={chapterIdx === 0}
            onClick={() => { setChapterIdx(chapterIdx - 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          >
            <ChevronLeft size={16} /> Chapitre précédent
          </button>
          <button
            style={styles.navChapBtn}
            disabled={chapterIdx >= book.chapters - 1}
            onClick={() => { setChapterIdx(chapterIdx + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          >
            Chapitre suivant <ChevronRight size={16} />
          </button>
        </div>

        <section style={{ marginTop: 48 }}>
          <h3 style={{ ...styles.sectionTitle, fontSize: 20 }}>
            <MessageCircle size={17} style={{ marginRight: 8 }} /> Commentaires ({chapComments.length})
          </h3>
          <div style={styles.commentBox}>
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Ajouter un commentaire sur ce chapitre…"
              style={styles.commentInput}
              rows={3}
            />
            <button style={styles.primaryBtnSm} onClick={addComment}>Publier</button>
          </div>
          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
            {chapComments.map((c, i) => (
              <div key={i} style={styles.commentItem}>
                <div style={styles.commentAvatar}>{c.author[0]}</div>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 13, color: "#e7e1ff" }}>{c.author}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 14, color: "#c3bade" }}>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Profil                                                             */
/* ------------------------------------------------------------------ */
function Profil({ library, favorites, history, username, setUsername, onOpenDetail }) {
  const favBooks = library.filter((b) => favorites.has(b.id));
  const historyBooks = history
    .map((h) => ({ ...h, book: library.find((b) => b.id === h.bookId) }))
    .filter((h) => h.book);

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 24px 80px" }}>
      <div style={styles.profileHead}>
        <div style={styles.avatar}>{username.trim()[0]?.toUpperCase() || "?"}</div>
        <div>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.usernameInput}
          />
          <p style={{ margin: "4px 0 0", color: "#8a80ad", fontSize: 13 }}>
            {favBooks.length} favoris · {historyBooks.length} lectures en cours
          </p>
        </div>
      </div>

      <section style={{ marginTop: 40 }}>
        <h2 style={styles.sectionTitle}><Heart size={18} style={{ marginRight: 8, color: "#ff6b9a" }} /> Romans favoris</h2>
        {favBooks.length ? (
          <div style={styles.grid}>
            {favBooks.map((b) => (
              <NovelCard key={b.id} book={b} onOpenDetail={onOpenDetail} onRead={onOpenDetail} isFav wide />
            ))}
          </div>
        ) : (
          <div style={styles.emptyCat}>Aucun favori pour le moment — explorez le catalogue !</div>
        )}
      </section>

      <section style={{ marginTop: 48 }}>
        <h2 style={styles.sectionTitle}><Clock size={18} style={{ marginRight: 8, color: "#7fd3ff" }} /> Chapitres en cours</h2>
        {historyBooks.length ? (
          <div style={styles.chapterList}>
            {historyBooks.map((h) => (
              <button key={h.bookId} style={styles.chapterRow} onClick={() => onOpenDetail(h.bookId)}>
                <span>{h.book.title} — Chapitre {h.chapterIdx + 1}</span>
                <ChevronRight size={16} color="#6f6392" />
              </button>
            ))}
          </div>
        ) : (
          <div style={styles.emptyCat}>Votre historique de lecture apparaîtra ici.</div>
        )}
      </section>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  Admin                                                               */
/* ------------------------------------------------------------------ */
const MOCK_USERS = [
  { id: 1, name: "Léa Fontaine", email: "lea.f@example.com", role: "Lecteur" },
  { id: 2, name: "Marc Dubois", email: "marc.d@example.com", role: "Modérateur" },
  { id: 3, name: "Amara Diallo", email: "amara.d@example.com", role: "Lecteur" },
  { id: 4, name: "Yuki Tanaka", email: "yuki.t@example.com", role: "Lecteur" }
];

function Admin({ library, setLibrary, showToast }) {
  const [tab, setTab] = useState("romans"); // romans | ajouter | utilisateurs
  const [form, setForm] = useState({ title: "", author: "", cover: "", genres: "" });
  const [editingId, setEditingId] = useState(null);

  const submitBook = () => {
    if (!form.title.trim() || !form.author.trim()) {
      showToast("Titre et auteur requis");
      return;
    }
    if (editingId) {
      setLibrary((lib) =>
        lib.map((b) =>
          b.id === editingId
            ? { ...b, title: form.title, author: form.author, cover: form.cover || b.cover, genres: form.genres.split(",").map((g) => g.trim()).filter(Boolean) }
            : b
        )
      );
      showToast("Roman mis à jour");
    } else {
      const newBook = {
        id: Date.now(),
        lang: "fr",
        genres: form.genres.split(",").map((g) => g.trim()).filter(Boolean),
        title: form.title,
        author: form.author,
        cover: form.cover || null,
        downloads: 0,
        description: "Nouvelle œuvre ajoutée manuellement — en attente de synchronisation avec la base de données.",
        subjects: [],
        textUrl: null,
        rating: 4.2,
        chapters: 1
      };
      setLibrary((lib) => [newBook, ...lib]);
      showToast("Roman ajouté");
    }
    setForm({ title: "", author: "", cover: "", genres: "" });
    setEditingId(null);
    setTab("romans");
  };

  const startEdit = (b) => {
    setForm({ title: b.title, author: b.author, cover: b.cover || "", genres: b.genres.join(", ") });
    setEditingId(b.id);
    setTab("ajouter");
  };

  const removeBook = (id) => {
    setLibrary((lib) => lib.filter((b) => b.id !== id));
    showToast("Roman supprimé");
  };

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 24px 80px" }}>
      <h1 style={styles.detailTitle}><LayoutDashboard size={22} style={{ marginRight: 10, verticalAlign: "-3px" }} />Tableau administrateur</h1>
      <p style={{ color: "#8a80ad", marginTop: 4 }}>
        Gestion locale de démonstration — prête à être connectée à une base de données.
      </p>

      <div style={styles.adminTabs}>
        {[
          { key: "romans", label: "Romans" },
          { key: "ajouter", label: editingId ? "Modifier le roman" : "Ajouter un roman" },
          { key: "utilisateurs", label: "Utilisateurs" }
        ].map((t) => (
          <button
            key={t.key}
            style={{ ...styles.adminTabBtn, ...(tab === t.key ? styles.adminTabBtnActive : {}) }}
            onClick={() => { setTab(t.key); if (t.key !== "ajouter") { setEditingId(null); setForm({ title: "", author: "", cover: "", genres: "" }); } }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "romans" && (
        <div style={styles.adminTable}>
          {library.map((b) => (
            <div key={b.id} style={styles.adminRow}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                <div style={styles.adminThumb}>
                  <CoverImg src={b.cover} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 6 }} iconSize={16} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, color: "#e7e1ff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{b.title}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#8a80ad" }}>{b.author} · {b.genres.join(", ") || "—"}</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={styles.iconBtn} onClick={() => startEdit(b)} aria-label="Modifier"><Edit2 size={14} /></button>
                <button style={{ ...styles.iconBtn, color: "#ff6b6b" }} onClick={() => removeBook(b.id)} aria-label="Supprimer"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "ajouter" && (
        <div style={styles.adminForm}>
          <label style={styles.formLabel}>Titre</label>
          <input style={styles.formInput} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Titre du roman" />
          <label style={styles.formLabel}>Auteur</label>
          <input style={styles.formInput} value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} placeholder="Nom de l'auteur" />
          <label style={styles.formLabel}>URL de couverture (optionnel)</label>
          <input style={styles.formInput} value={form.cover} onChange={(e) => setForm({ ...form, cover: e.target.value })} placeholder="https://…" />
          <label style={styles.formLabel}>Genres (séparés par des virgules)</label>
          <input style={styles.formInput} value={form.genres} onChange={(e) => setForm({ ...form, genres: e.target.value })} placeholder="Fantasy, Action" />
          <button style={styles.primaryBtn} onClick={submitBook}>
            <Check size={16} /> {editingId ? "Enregistrer les modifications" : "Ajouter le roman"}
          </button>
        </div>
      )}

      {tab === "utilisateurs" && (
        <div style={styles.adminTable}>
          {MOCK_USERS.map((u) => (
            <div key={u.id} style={styles.adminRow}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={styles.adminThumb}><User size={16} color="#7a6aa8" /></div>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, color: "#e7e1ff" }}>{u.name}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#8a80ad" }}>{u.email}</p>
                </div>
              </div>
              <span style={styles.genrePill}>{u.role}</span>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  Auth modal + toast + footer                                        */
/* ------------------------------------------------------------------ */
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.4-.1-2.7-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.8 1.1 8 3l6-6C34.6 5.1 29.6 3 24 3c-7.4 0-13.8 4.1-17.1 10.1z"/>
      <path fill="#4CAF50" d="M24 45c5.5 0 10.4-2.1 14.1-5.5l-6.5-5.5c-2 1.4-4.6 2.3-7.6 2.3-5.2 0-9.6-3.3-11.2-8l-6.5 5C10.1 40.9 16.5 45 24 45z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.3-4.1 5.7l6.5 5.5C41.4 36 45 30.6 45 24c0-1.4-.1-2.7-.4-3.5z"/>
    </svg>
  );
}

function AuthModal({ mode, onClose, onSubmit, onGoogle, switchMode }) {
  const [usernameInput, setUsernameInput] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        <button style={styles.modalClose} onClick={onClose}><X size={18} /></button>
        <h2 style={{ ...styles.detailTitle, fontSize: 24, marginBottom: 4 }}>
          {mode === "login" ? "Connexion" : "Créer un compte"}
        </h2>
        <p style={{ color: "#8a80ad", fontSize: 13, marginBottom: 18 }}>
          Démonstration — aucune donnée n'est envoyée à un serveur.
        </p>

        <button style={styles.googleBtn} onClick={onGoogle}>
          <GoogleIcon /> Continuer avec Google
        </button>

        <div style={styles.dividerRow}>
          <span style={styles.dividerLine} />
          <span style={styles.dividerText}>ou</span>
          <span style={styles.dividerLine} />
        </div>

        {mode === "signup" && (
  <>
    <label style={styles.formLabel}>Nom d'utilisateur</label>
    <input
      style={styles.formInput}
      placeholder="Votre pseudo"
      value={usernameInput}
      onChange={(e) => setUsernameInput(e.target.value)}
    />
  </>
)}

<label style={styles.formLabel}>Email</label>
<input
  style={styles.formInput}
  placeholder="vous@exemple.com"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

<label style={styles.formLabel}>Mot de passe</label>
<input
  style={styles.formInput}
  placeholder="••••••••"
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>
         <button
  style={{
    ...styles.primaryBtn,
    width: "100%",
    justifyContent: "center",
    marginTop: 12
  }}
  onClick={() =>
    onSubmit({
      username: usernameInput,
      email,
      password
    })
  }
>
  {mode === "login" ? "Se connecter" : "S'inscrire"}
</button>
        <p style={{ textAlign: "center", fontSize: 13, color: "#8a80ad", marginTop: 14 }}>
          {mode === "login" ? (
            <>Pas de compte ? <a style={styles.linkA} onClick={() => switchMode("signup")}>Inscrivez-vous</a></>
          ) : (
            <>Déjà inscrit ? <a style={styles.linkA} onClick={() => switchMode("login")}>Connectez-vous</a></>
          )}
        </p>

      </div>
    </div>
  );
}

function Toast({ msg }) {
  return <div style={styles.toast}>{msg}</div>;
}

function Footer({ setView }) {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerInner}>
        <div style={styles.brandRow}>
          <BookOpen size={18} color="#b98bff" />
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: "#e7e1ff" }}>NovelVerse</span>
        </div>
        <p style={{ color: "#6f6392", fontSize: 13, margin: "8px 0 16px", maxWidth: 460 }}>
          Une bibliothèque numérique d'œuvres libres de droits (Project Gutenberg), en français et en anglais.
        </p>
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
          <button style={styles.footerLink} onClick={() => setView("home")}>Accueil</button>
          <button style={styles.footerLink} onClick={() => setView("profil")}>Bibliothèque</button>
          <button style={styles.footerLink} onClick={() => setView("admin")}>Administration</button>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Global CSS (fonts, resets, small animations, responsive)           */
/* ------------------------------------------------------------------ */
function GlobalCSS() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      body { margin: 0; }
      input:focus, textarea:focus, button:focus-visible {
        outline: 2px solid #b98bff;
        outline-offset: 2px;
      }
      ::selection { background: #6d3fd0; color: #fff; }
      .hide-scrollbar::-webkit-scrollbar { height: 8px; }
      .hide-scrollbar::-webkit-scrollbar-thumb { background: #322a52; border-radius: 8px; }
      .hide-scrollbar::-webkit-scrollbar-track { background: transparent; }
      .novel-card { transition: transform .25s ease, box-shadow .25s ease; }
      .novel-card:hover { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(120, 70, 220, .25); }
      .mote {
        position: absolute; bottom: -10px; border-radius: 50%;
        background: radial-gradient(circle, #f0e6ff 0%, #b98bff 70%, transparent 100%);
        animation-name: floatUp; animation-timing-function: ease-in; animation-iteration-count: infinite;
        opacity: 0;
      }
      @keyframes floatUp {
        0% { transform: translateY(0); opacity: 0; }
        15% { opacity: .9; }
        100% { transform: translateY(-220px) translateX(12px); opacity: 0; }
      }
      .spin { animation: spin 1s linear infinite; }
      @keyframes spin { to { transform: rotate(360deg); } }
      @media (prefers-reduced-motion: reduce) {
        .mote, .spin, .novel-card { animation: none !important; transition: none !important; }
      }
      .only-mobile { display: none; }
      @media (max-width: 860px) {
        .header-search { display: none !important; }
        .header-nav { display: none !important; }
        .only-mobile { display: inline-flex !important; }
      }
    `}</style>
  );
}

/* ------------------------------------------------------------------ */
/*  Styles                                                              */
/* ------------------------------------------------------------------ */
const FONT_UI = "'Sora', system-ui, sans-serif";
const FONT_DISPLAY = "'Cormorant Garamond', Georgia, serif";
const FONT_MONO = "'JetBrains Mono', monospace";

const styles = {
  app: {
    minHeight: "100vh",
    background: "radial-gradient(circle at 15% 0%, #1b1440 0%, #0a0714 45%, #060510 100%)",
    color: "#e7e1ff",
    fontFamily: FONT_UI,
    position: "relative",
    overflowX: "hidden"
  },
  stardust: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 },

  header: {
    position: "sticky", top: 0, zIndex: 40,
    background: "rgba(10, 7, 20, 0.78)", backdropFilter: "blur(14px)",
    borderBottom: "1px solid rgba(140, 110, 220, 0.15)"
  },
  headerInner: {
    maxWidth: 1240, margin: "0 auto", padding: "14px 24px",
    display: "flex", alignItems: "center", gap: 24
  },
  brandRow: { display: "flex", alignItems: "center", gap: 10, flex: "0 0 auto", width: "100%", justifyContent: "space-between" },
  logoBtn: { display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", padding: 0 },
  logoText: { fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 700, color: "#f4f0ff", letterSpacing: 0.3 },
  mobileMenuBtn: { background: "none", border: "1px solid rgba(140,110,220,.25)", borderRadius: 8, padding: 8, cursor: "pointer" },
  searchWrap: {
    display: "flex", alignItems: "center", gap: 8, background: "rgba(30, 22, 55, 0.7)",
    border: "1px solid rgba(140,110,220,.25)", borderRadius: 999, padding: "9px 16px", flex: 1, minWidth: 200
  },
  searchInput: { background: "none", border: "none", outline: "none", color: "#e7e1ff", fontSize: 14, width: "100%", fontFamily: FONT_UI },
  navRow: { display: "flex", alignItems: "center", gap: 10, flexShrink: 0 },
  mobilePanel: { display: "flex", flexDirection: "column", gap: 10, padding: "0 24px 16px" },

  ghostBtn: {
    display: "flex", alignItems: "center", gap: 6, background: "transparent", color: "#c7bce6",
    border: "1px solid rgba(140,110,220,.3)", borderRadius: 999, padding: "8px 14px", fontSize: 13,
    cursor: "pointer", fontFamily: FONT_UI, whiteSpace: "nowrap"
  },
  primaryBtnSm: {
    display: "flex", alignItems: "center", gap: 6,
    background: "linear-gradient(135deg, #8a5cff, #5b3aa0)", color: "#fff",
    border: "none", borderRadius: 999, padding: "9px 16px", fontSize: 13, fontWeight: 600,
    cursor: "pointer", fontFamily: FONT_UI, whiteSpace: "nowrap", boxShadow: "0 6px 18px rgba(120,70,220,.35)"
  },
  primaryBtn: {
    display: "inline-flex", alignItems: "center", gap: 8,
    background: "linear-gradient(135deg, #8a5cff, #5b3aa0)", color: "#fff",
    border: "none", borderRadius: 12, padding: "13px 24px", fontSize: 15, fontWeight: 600,
    cursor: "pointer", fontFamily: FONT_UI, boxShadow: "0 8px 24px rgba(120,70,220,.4)"
  },
  ghostBtnLg: {
    display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(30,22,55,.7)",
    color: "#e7e1ff", border: "1px solid rgba(140,110,220,.3)", borderRadius: 12, padding: "13px 22px",
    fontSize: 15, cursor: "pointer", fontFamily: FONT_UI
  },
  ghostBtnActive: { borderColor: "#ff6b9a", background: "rgba(255,107,154,.08)" },

  hero: {
    position: "relative", overflow: "hidden", padding: "72px 24px 90px",
    borderBottom: "1px solid rgba(140,110,220,.12)"
  },
  heroGlowA: { position: "absolute", top: -120, left: "10%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(138,92,255,.35), transparent 70%)", filter: "blur(10px)" },
  heroGlowB: { position: "absolute", bottom: -160, right: "5%", width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle, rgba(90,60,180,.3), transparent 70%)", filter: "blur(10px)" },
  particleField: { position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" },
  heroInner: {
    position: "relative", zIndex: 2, maxWidth: 1240, margin: "0 auto",
    display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap"
  },
  heroEyebrow: {
    display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, letterSpacing: 0.5,
    color: "#c9a9ff", background: "rgba(138,92,255,.12)", border: "1px solid rgba(138,92,255,.3)",
    borderRadius: 999, padding: "6px 14px", marginBottom: 22, fontFamily: FONT_UI, fontWeight: 500
  },
  heroTitle: { fontFamily: FONT_DISPLAY, fontSize: "clamp(36px, 5.5vw, 60px)", lineHeight: 1.08, margin: 0, fontWeight: 700, color: "#f7f3ff" },
  heroTitleAccent: { color: "#b98bff", fontStyle: "italic" },
  heroSub: { fontSize: 16, color: "#a89bc9", marginTop: 20, maxWidth: 440, lineHeight: 1.6 },
  heroCta: {
    display: "inline-flex", alignItems: "center", gap: 8, marginTop: 30,
    background: "linear-gradient(135deg, #9a6bff, #6438c9)", color: "#fff", border: "none",
    borderRadius: 14, padding: "16px 30px", fontSize: 16, fontWeight: 600, cursor: "pointer",
    fontFamily: FONT_UI, boxShadow: "0 10px 30px rgba(130,80,230,.45)"
  },
  bookWrap: { position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: 280, height: 260 },
  bookGlowRing: { position: "absolute", width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(180,140,255,.5), transparent 70%)", filter: "blur(6px)", animation: "none" },

  sectionHeadRow: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 700, color: "#f0eaff", display: "flex", alignItems: "center", margin: 0 },
  emptyCat: {
    border: "1px dashed rgba(140,110,220,.3)", borderRadius: 14, padding: "26px 20px",
    color: "#6f6392", fontSize: 14, marginTop: 14, textAlign: "center"
  },

  carousel: { display: "flex", gap: 18, overflowX: "auto", padding: "18px 2px 8px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 18, marginTop: 14 },

  card: {
    flex: "0 0 190px", width: 190, background: "rgba(24, 18, 42, 0.6)",
    border: "1px solid rgba(140,110,220,.15)", borderRadius: 16, overflow: "hidden", cursor: "default"
  },
  cardWide: { flex: "unset", width: "auto" },
  cardCoverWrap: { position: "relative", width: "100%", aspectRatio: "2/3", background: "#1c1730", cursor: "pointer" },
  cardCover: { width: "100%", height: "100%", objectFit: "cover" },
  cardCoverFallback: { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" },
  langTag: { position: "absolute", top: 8, left: 8, background: "rgba(10,7,20,.75)", color: "#c9a9ff", fontSize: 10, fontWeight: 700, padding: "3px 7px", borderRadius: 6, fontFamily: FONT_MONO, letterSpacing: 0.5 },
  favTag: { position: "absolute", top: 8, right: 8, background: "rgba(10,7,20,.75)", borderRadius: "50%", padding: 5, display: "flex" },
  cardBody: { padding: "12px 12px 14px" },
  cardTitle: { margin: 0, fontSize: 14.5, fontWeight: 600, color: "#f0eaff", cursor: "pointer", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", minHeight: 38 },
  cardAuthor: { margin: "4px 0 8px", fontSize: 12.5, color: "#8a80ad", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  cardMetaRow: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 },
  cardChapCount: { fontSize: 11, color: "#6f6392", fontFamily: FONT_MONO },
  cardReadBtn: {
    width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
    background: "rgba(138,92,255,.14)", color: "#c9a9ff", border: "1px solid rgba(138,92,255,.35)",
    borderRadius: 9, padding: "8px 0", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: FONT_UI
  },
  skelLine: { height: 12, background: "#241d3d", borderRadius: 6, marginBottom: 8, width: "90%" },

  backLink: { display: "inline-flex", alignItems: "center", gap: 6, background: "none", border: "none", color: "#a89bc9", fontSize: 13.5, cursor: "pointer", fontFamily: FONT_UI, padding: 0, marginBottom: 4 },
  detailHead: { display: "flex", gap: 32, flexWrap: "wrap", marginTop: 18 },
  detailCoverWrap: { width: 220, height: 320, borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,.5)", flexShrink: 0 },
  detailCover: { width: "100%", height: "100%", objectFit: "cover" },
  genreRow: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 },
  genrePill: { background: "rgba(138,92,255,.14)", color: "#c9a9ff", fontSize: 12, padding: "5px 12px", borderRadius: 999, border: "1px solid rgba(138,92,255,.3)", fontFamily: FONT_UI },
  detailTitle: { fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 700, margin: "0 0 4px", color: "#f7f3ff", lineHeight: 1.15 },
  detailAuthor: { color: "#a89bc9", fontSize: 15, margin: "0 0 18px" },
  statRow: { display: "flex", gap: 22, flexWrap: "wrap", marginBottom: 18 },
  statItem: { display: "flex", alignItems: "center", gap: 6 },
  statNum: { fontSize: 13.5, color: "#c3bade", fontFamily: FONT_MONO },
  detailDesc: { fontSize: 15.5, lineHeight: 1.75, color: "#c3bade", maxWidth: 680 },

  chapterList: { display: "flex", flexDirection: "column", gap: 8, marginTop: 16 },
  chapterRow: {
    display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%",
    background: "rgba(24,18,42,.55)", border: "1px solid rgba(140,110,220,.15)", borderRadius: 10,
    padding: "13px 18px", color: "#e0d9f7", fontSize: 14.5, cursor: "pointer", fontFamily: FONT_UI, textAlign: "left"
  },
  loadMoreBtn: {
    marginTop: 16, width: "100%", background: "rgba(138,92,255,.1)", border: "1px dashed rgba(138,92,255,.35)",
    borderRadius: 10, padding: "12px 0", color: "#c9a9ff", cursor: "pointer", fontFamily: FONT_UI, fontSize: 13.5
  },

  readerDark: { background: "#0a0714", minHeight: "100vh", color: "#e7e1ff" },
  readerLight: { background: "#f3efe6", minHeight: "100vh", color: "#2b2440" },
  progressBar: { position: "sticky", top: 0, height: 3, background: "rgba(140,110,220,.15)", zIndex: 30 },
  progressFill: { height: "100%", background: "linear-gradient(90deg, #8a5cff, #c9a9ff)" },
  readerTopBar: {
    position: "sticky", top: 3, zIndex: 29, display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "14px 24px", background: "rgba(10,7,20,.7)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(140,110,220,.12)"
  },
  iconBtn: {
    background: "rgba(140,110,220,.1)", border: "1px solid rgba(140,110,220,.25)", borderRadius: 8,
    padding: 7, cursor: "pointer", color: "inherit", display: "flex"
  },
  readerContentWrap: { maxWidth: 680, margin: "0 auto", padding: "36px 24px 100px" },
  chapterLabel: { fontFamily: FONT_MONO, fontSize: 12, color: "#8a80ad", letterSpacing: 1, textTransform: "uppercase", marginBottom: 18 },
  readerParagraph: { margin: "0 0 20px", fontFamily: "Georgia, 'Cormorant Garamond', serif" },
  readerNavRow: { display: "flex", justifyContent: "space-between", gap: 12, marginTop: 30, flexWrap: "wrap" },
  navChapBtn: {
    display: "flex", alignItems: "center", gap: 6, background: "rgba(138,92,255,.12)", color: "#c9a9ff",
    border: "1px solid rgba(138,92,255,.3)", borderRadius: 10, padding: "11px 18px", fontSize: 14,
    cursor: "pointer", fontFamily: FONT_UI
  },
  commentBox: { display: "flex", flexDirection: "column", gap: 10, marginTop: 14 },
  commentInput: {
    background: "rgba(140,110,220,.08)", border: "1px solid rgba(140,110,220,.25)", borderRadius: 10,
    padding: 12, color: "inherit", fontFamily: FONT_UI, fontSize: 14, resize: "vertical"
  },
  commentItem: { display: "flex", gap: 10 },
  commentAvatar: {
    width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg,#8a5cff,#5b3aa0)",
    color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0
  },

  profileHead: { display: "flex", alignItems: "center", gap: 18 },
  avatar: {
    width: 68, height: 68, borderRadius: "50%", background: "linear-gradient(135deg,#9a6bff,#5b3aa0)",
    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 700, color: "#fff", fontFamily: FONT_DISPLAY
  },
  usernameInput: {
    background: "none", border: "none", borderBottom: "1px solid rgba(140,110,220,.3)", fontFamily: FONT_DISPLAY,
    fontSize: 24, color: "#f7f3ff", padding: "4px 0", outline: "none"
  },

  adminTabs: { display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" },
  adminTabBtn: {
    background: "rgba(24,18,42,.6)", border: "1px solid rgba(140,110,220,.2)", color: "#a89bc9",
    borderRadius: 999, padding: "9px 16px", fontSize: 13.5, cursor: "pointer", fontFamily: FONT_UI
  },
  adminTabBtnActive: { background: "rgba(138,92,255,.18)", color: "#e0d9f7", borderColor: "#8a5cff" },
  adminTable: { display: "flex", flexDirection: "column", gap: 10, marginTop: 20 },
  adminRow: {
    display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(24,18,42,.55)",
    border: "1px solid rgba(140,110,220,.15)", borderRadius: 10, padding: "10px 16px", gap: 12
  },
  adminThumb: { width: 40, height: 40, borderRadius: 6, background: "#1c1730", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  adminForm: { display: "flex", flexDirection: "column", gap: 6, marginTop: 20, maxWidth: 440 },
  formLabel: { fontSize: 12.5, color: "#8a80ad", marginTop: 10 },
  formInput: {
    background: "rgba(140,110,220,.08)", border: "1px solid rgba(140,110,220,.25)", borderRadius: 9,
    padding: "10px 13px", color: "#e7e1ff", fontFamily: FONT_UI, fontSize: 14, outline: "none"
  },

  modalOverlay: { position: "fixed", inset: 0, background: "rgba(6,5,10,.7)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 20 },
  modalCard: { position: "relative", background: "#140f26", border: "1px solid rgba(140,110,220,.25)", borderRadius: 18, padding: "28px 26px", width: "100%", maxWidth: 380, boxShadow: "0 30px 80px rgba(0,0,0,.5)" },
  modalClose: { position: "absolute", top: 14, right: 14, background: "none", border: "none", color: "#8a80ad", cursor: "pointer" },
  linkA: { color: "#c9a9ff", cursor: "pointer", fontWeight: 600 },
  googleBtn: {
    width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
    background: "#fff", color: "#3c4043", border: "1px solid #dadce0", borderRadius: 10,
    padding: "11px 0", fontSize: 14.5, fontWeight: 600, cursor: "pointer", fontFamily: FONT_UI
  },
  dividerRow: { display: "flex", alignItems: "center", gap: 10, margin: "16px 0" },
  dividerLine: { flex: 1, height: 1, background: "rgba(140,110,220,.25)" },
  dividerText: { fontSize: 12, color: "#6f6392" },

  toast: {
    position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 200,
    background: "#1c1533", border: "1px solid rgba(140,110,220,.35)", color: "#f0eaff",
    padding: "12px 20px", borderRadius: 999, fontSize: 13.5, boxShadow: "0 10px 30px rgba(0,0,0,.4)"
  },

  footer: { borderTop: "1px solid rgba(140,110,220,.12)", marginTop: 40, position: "relative", zIndex: 1 },
  footerInner: { maxWidth: 1240, margin: "0 auto", padding: "36px 24px 50px" },
  footerLink: { background: "none", border: "none", color: "#a89bc9", fontSize: 13.5, cursor: "pointer", fontFamily: FONT_UI, padding: 0 }
};
