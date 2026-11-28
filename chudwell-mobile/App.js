import { useEffect, useRef, useState } from "react";
import {
<<<<<<< HEAD
  Alert, Image, Modal, Pressable, SafeAreaView, ScrollView, TextInput,
  ActivityIndicator, StyleSheet, View, Text as NativeText,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import * as SecureStore from "expo-secure-store";
import { Audio } from "expo-av";
import { Ionicons } from "@expo/vector-icons";
import { PlayfairDisplay_600SemiBold, PlayfairDisplay_700Bold, PlayfairDisplay_700Bold_Italic } from "@expo-google-fonts/playfair-display";
import { PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold } from "@expo-google-fonts/plus-jakarta-sans";
import { DMMono_400Regular } from "@expo-google-fonts/dm-mono";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { defaultBooks, defaultReaderData } from "../chudwell-client/src/data/seed";
import {
  login, logout, register, getMe, getBooks, getNotifications,
=======
  Alert, Image, Modal, Pressable, SafeAreaView, ScrollView, Text, TextInput,
  ActivityIndicator, StyleSheet, View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import * as SecureStore from "expo-secure-store";
import * as ImagePicker from "expo-image-picker";
import { Audio } from "expo-av";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  login, logout, register, getMe, getBooks, getNotifications,
  createBook, updateBook, uploadCover, createReaderRequest,
  getMyReaderRequests, getWriterRequests, updateReaderRequest,
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
} from "./src/api";

const COVER_BASE = "https://raw.githubusercontent.com/ivengie/chudwell/main/chudwell-client/public/";

<<<<<<< HEAD
const STORAGE = { library: "@chudwell/library", reader: "@chudwell/reader", lists: "@chudwell/lists" };
const countWords = (text = "") => text.split(/\s+/).filter(Boolean).length;
const WEB_SEED_BOOKS = Object.entries(defaultBooks).map(([id, book]) => {
  const chapters = defaultReaderData[id]?.chapters || [];
  return {
    ...book,
    id: Number(id),
    words: countWords(book.synopsis) + chapters.reduce((total, chapter) => total + countWords(chapter.text), 0),
    hearts: chapters.reduce((total, chapter) => total + Number(chapter.likes || 0), 0),
  };
});

export default function App() {
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_600SemiBold, PlayfairDisplay_700Bold, PlayfairDisplay_700Bold_Italic,
    PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold,
    DMMono_400Regular,
  });
  const [tab, setTab] = useState("home");
  const [screen, setScreen] = useState(null);
  const [theme, setTheme] = useState("light");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [library, setLibrary] = useState(WEB_SEED_BOOKS);
  const [readerData, setReaderData] = useState(defaultReaderData);
=======
const SEED_BOOKS = [
  { id: 1, title: "A House made of Weather", author: "mira alvarez", tag: "Fiction", tags: ["Fiction", "Drama", "Romance"], status: "ongoing", cover: "images/a-house-made-of-weather.jpg", synopsis: "In a quiet coastal village where storm winds carry forgotten memories, an architect inherits an ancestral manor that shifts whenever rain falls.", words: 1200, hearts: 64 },
  { id: 2, title: "Pride and Prejudice", author: "Jane Austen", tag: "Romance", tags: ["Romance", "Fiction"], status: "ongoing", cover: "images/pride-and-prejudice.jpg", synopsis: "A witty study of manners, marriage, and first impressions in Georgian England.", words: 104000, hearts: 88 },
  { id: 3, title: "Bulletproof", author: "tahliepurvis", tag: "Romance", tags: ["Romance", "Fiction"], status: "completed", cover: "images/bulletproof.jpg", synopsis: "Franny discovers why former popular boy Tyler fell from grace and enters his dangerous world.", words: 85000, hearts: 96 },
  { id: 4, title: "Soft as a Revolution", author: "j. s. park", tag: "Literary", tags: ["Literary", "Drama"], status: "ongoing", cover: "images/soft-as-a-revolution.jpg", synopsis: "Three art students run an underground printing press during a period of artistic transformation.", words: 64000, hearts: 59 },
  { id: 5, title: "The Song of Achilles", author: "Madeline Miller", tag: "Fantasy", tags: ["Fantasy", "Romance", "Historical Fiction"], status: "completed", cover: "images/song-of-achilles.jpg", synopsis: "Patroclus follows Achilles toward love, war, and a fate neither can escape.", words: 104625, hearts: 0 },
];

const SEED_READER_DATA = {
  1: { title: "A House Made of Weather", chapters: [
    { title: "Chapter 1 — The House Listens", likes: 64, likedByUser: false, musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", comments: [{ user: "Arwen", text: "The opening image is gorgeous." }, { user: "Rae", text: "A beautiful slow-burn mystery." }], text: "The first time the hall changed shape, Mira was not afraid. She was only tired, and the rain had been falling for three days.\n\nIn the old house at the end of Gull Lane, every window held a different weather system. The staircase bowed like a question mark, and the wallpaper seemed to listen." },
    { title: "Chapter 2 — Salt Between the Floorboards", likes: 51, likedByUser: false, comments: [{ user: "Iris", text: "The atmosphere is wonderful." }], text: "Mira found the kitchen at dawn, streaked with pale mineral dust that smelled faintly of the sea.\n\nUnder the pantry door, she found a ledger bound in blue cloth and a note: For the girl who can hear the weather." },
  ] },
  2: { title: "Pride and Prejudice", chapters: [{ title: "Chapter 1 — The Meryton Assembly", likes: 88, likedByUser: false, comments: [{ user: "Emma", text: "Elizabeth's wit shines." }], text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.\n\nMr. Bingley's arrival at Netherfield Park begins a season of balls, gossip, and first impressions." }] },
  3: { title: "Bulletproof", chapters: [{ title: "Chapter 1 — The Price of a Secret", likes: 96, likedByUser: false, comments: [{ user: "Mara", text: "Franny feels instantly real." }], text: "Franny had never believed the rumors until she saw Tyler Worth outside the old train station with a split lip and a black eye.\n\nThe school had decided he was a cautionary tale." }] },
  4: { title: "Soft as a Revolution", chapters: [{ title: "Chapter 1 — Ink on the Window", likes: 42, likedByUser: false, comments: [{ user: "Pip", text: "I can feel the art-school energy." }], text: "By the time the first rain began, the students had filled three notebooks with ideas too big to keep private.\n\nThe print room smelled of oil, damp cardboard, and ink." }] },
  5: { title: "The Song of Achilles", chapters: [{ title: "Chapter 1 — Exile", likes: 0, likedByUser: false, comments: [], text: "My father was a king and the lord of many ships. He sat long at his table and spoke of honor, while I learned that the best place beside a hero is also the most dangerous." }] },
};

const EMPTY_DRAFT = { title: "Untitled Story", synopsis: "", tags: "", status: "ongoing", cover_url: "", cover: "", chapters: [] };
const STORAGE = { library: "@chudwell/library", reader: "@chudwell/reader", lists: "@chudwell/lists", drafts: "@chudwell/drafts" };

export default function App() {
  const [tab, setTab] = useState("home");
  const [screen, setScreen] = useState(null);
  const [library, setLibrary] = useState(SEED_BOOKS);
  const [readerData, setReaderData] = useState(SEED_READER_DATA);
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
  const [lists, setLists] = useState([
    { name: "Liked Books", icon: "♥", books: [1, 3] },
    { name: "Reading list 1", icon: "📚", books: [] },
  ]);
<<<<<<< HEAD
=======
  const [drafts, setDrafts] = useState([]);
  const [published, setPublished] = useState([]);
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [registering, setRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notifications, setNotifications] = useState([]);
<<<<<<< HEAD
  const soundRef = useRef(null);
  const styles = createStyles(theme);
  const Text = ({ style, ...props }) => <NativeText {...props} style={[styles.text, style]} />;
  const bookStats = (book) => {
    const chapters = readerData[String(book.id)]?.chapters || readerData[book.id]?.chapters;
    if (!chapters?.length) return book;
    return {
      ...book,
      words: countWords(book.synopsis) + chapters.reduce((total, chapter) => total + countWords(chapter.text), 0),
      hearts: chapters.reduce((total, chapter) => total + Number(chapter.likes || 0), 0),
    };
  };

  useEffect(() => {
    AsyncStorage.getItem("@chudwell/theme").then((saved) => { if (saved === "dark" || saved === "light") setTheme(saved); }).catch(() => {});
  }, []);
  useEffect(() => { AsyncStorage.setItem("@chudwell/theme", theme).catch(() => {}); }, [theme]);
=======
  const [requests, setRequests] = useState([]);
  const [writerRequests, setWriterRequests] = useState([]);
  const [busyId, setBusyId] = useState(null);
  const soundRef = useRef(null);
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08

  useEffect(() => {
    (async () => {
      const token = await SecureStore.getItemAsync("access_token");
      if (token) {
        setLoggedIn(true);
<<<<<<< HEAD
        try { setUser(await getMe()); setLoggedIn(true); } catch { setLoggedIn(false); }
        if (await SecureStore.getItemAsync("access_token")) { try { setNotifications(await getNotifications()); } catch {} }
=======
        try { setUser(await getMe()); } catch { setLoggedIn(false); }
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
      }
      const entries = await Promise.all([
        AsyncStorage.getItem(STORAGE.library),
        AsyncStorage.getItem(STORAGE.reader),
        AsyncStorage.getItem(STORAGE.lists),
<<<<<<< HEAD
      ]);
      if (entries[0]) {
        const savedBooks = JSON.parse(entries[0]);
        setLibrary((current) => {
          const existing = new Set(current.map((book) => String(book.id)));
          return [...current, ...savedBooks.filter((book) => !existing.has(String(book.id)))];
        });
      }
      if (entries[1]) setReaderData({ ...defaultReaderData, ...JSON.parse(entries[1]) });
      if (entries[2]) setLists(JSON.parse(entries[2]));
=======
        AsyncStorage.getItem(STORAGE.drafts),
      ]);
      if (entries[0]) setLibrary([...SEED_BOOKS, ...JSON.parse(entries[0])]);
      if (entries[1]) setReaderData({ ...SEED_READER_DATA, ...JSON.parse(entries[1]) });
      if (entries[2]) setLists(JSON.parse(entries[2]));
      if (entries[3]) setDrafts(JSON.parse(entries[3]));
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
      try {
        const remote = await getBooks();
        if (Array.isArray(remote) && remote.length) {
          setLibrary((current) => {
<<<<<<< HEAD
            const remoteById = new Map(remote.map((book) => [String(book.id), book]));
            const merged = current.map((book) => {
              const serverBook = remoteById.get(String(book.id));
              const chapters = readerData[String(book.id)]?.chapters || readerData[book.id]?.chapters;
              const words = chapters?.length ? countWords(book.synopsis) + chapters.reduce((total, chapter) => total + countWords(chapter.text), 0) : Number(serverBook?.words ?? book.words);
              const hearts = chapters?.length ? chapters.reduce((total, chapter) => total + Number(chapter.likes || 0), 0) : Number(serverBook?.likes ?? book.hearts);
              return serverBook ? { ...book, ...serverBook, author: book.author, words, hearts, cover_url: serverBook.cover_url || undefined } : book;
            });
            const existing = new Set(merged.map((book) => String(book.id)));
            return [...merged, ...remote.filter((book) => !existing.has(String(book.id))).map((book) => ({
              ...book, author: book.author || "Chudwell author", cover: book.cover_url || "", words: Number(book.words || 0), hearts: Number(book.likes || 0),
=======
            const existing = new Set(current.map((book) => String(book.id)));
            return [...current, ...remote.filter((book) => !existing.has(String(book.id))).map((book) => ({
              ...book, author: "API writer", cover: book.cover_url || "", words: Number(book.words || 0), hearts: Number(book.likes || 0),
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
            }))];
          });
        }
      } catch {}
    })();
    return () => { if (soundRef.current) soundRef.current.unloadAsync(); };
  }, []);

  function persist(key, value) { AsyncStorage.setItem(key, JSON.stringify(value)); }
  function saveReader(next) { setReaderData(next); persist(STORAGE.reader, next); }
  function saveLists(next) { setLists(next); persist(STORAGE.lists, next); }
<<<<<<< HEAD
=======
  function saveDrafts(next) { setDrafts(next); persist(STORAGE.drafts, next); }
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08

  async function signIn() {
    setLoading(true); setError("");
    try {
      const account = await login(identifier.trim(), password);
      setUser(account); setLoggedIn(true); setPassword("");
      await refreshAccount();
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  }

  async function signUp() {
    setLoading(true); setError("");
    try {
      const account = await register(identifier.trim(), email.trim(), password, name.trim() || "Reader");
      setUser(account); setLoggedIn(true); setPassword(""); setEmail(""); setName("");
      await refreshAccount();
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  }

  async function refreshAccount() {
    setLoading(true); setError("");
    try {
<<<<<<< HEAD
      const account = await getMe();
      setUser(account);
      setNotifications(await getNotifications());
=======
      setNotifications(await getNotifications());
      setRequests(await getMyReaderRequests());
      const account = await getMe();
      setUser(account);
      if (account.role === "writer") setWriterRequests(await getWriterRequests());
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  }

  async function signOut() {
    await logout();
<<<<<<< HEAD
    setLoggedIn(false); setUser(null); setNotifications([]); setTab("home");
=======
    setLoggedIn(false); setUser(null); setNotifications([]); setRequests([]); setWriterRequests([]);
  }

  async function refreshReaderRequests() {
    setLoading(true); setError("");
    try { setRequests(await getMyReaderRequests()); } catch (err) { setError(err.message); } finally { setLoading(false); }
  }

  async function submitRequest(bookTitle, requestText) {
    if (!bookTitle.trim() || !requestText.trim()) return setError("Book title and request text are required.");
    setLoading(true); setError("");
    try { await createReaderRequest(bookTitle, requestText); await refreshReaderRequests(); Alert.alert("Sent", "Your request was sent to the writers."); }
    catch (err) { setError(err.message); } finally { setLoading(false); }
  }

  async function writerUpdate(id, status) {
    setBusyId(id);
    try { await updateReaderRequest(id, status); setWriterRequests(await getWriterRequests()); }
    catch (err) { setError(err.message); } finally { setBusyId(null); }
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
  }

  function openReader(book) {
    setScreen({ type: "reader", bookId: Number(book.id), chapter: 0 });
  }

  function openBook(book) { setScreen({ type: "book", book }); }

<<<<<<< HEAD
  if (!fontsLoaded) return <SafeAreaView style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: theme === "dark" ? "#545454" : "#f5f2ef" }}><ActivityIndicator color="#a85f68" /></SafeAreaView>;

=======
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
  const Header = ({ title, back = false }) => (
    <View style={styles.headerRow}>
      {back ? <Pressable onPress={() => setScreen(null)}><Text style={styles.back}>← Back</Text></Pressable> : <Text style={styles.title}>{title}</Text>}
      {back && <Text style={styles.headerTitle}>{title}</Text>}
    </View>
  );

  function BookCard({ book }) {
<<<<<<< HEAD
    book = bookStats(book);
=======
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
    const cover = book.cover_url || (book.cover ? `${COVER_BASE}${book.cover.replace(/^\/+/, "")}` : "");
    return (
      <Pressable style={styles.bookCard} onPress={() => openBook(book)}>
        {cover ? <Image source={{ uri: cover }} style={styles.cover} /> : <View style={[styles.cover, styles.coverFallback]}><Text style={styles.coverText}>{book.title}</Text></View>}
        <Text numberOfLines={2} style={styles.bookTitle}>{book.title}</Text>
        <Text style={styles.bookAuthor}>by {book.author || "Unknown author"}</Text>
        <Text style={styles.meta}>• {(book.status || "ongoing").toUpperCase()}  ·  {(book.words || 0).toLocaleString()} words</Text>
      </Pressable>
    );
  }

  function HomeScreen() {
<<<<<<< HEAD
    return <ScrollView contentContainerStyle={[styles.page, styles.homePage]}>
=======
    return <ScrollView contentContainerStyle={styles.page}>
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
      <Text style={styles.eyebrow}>A quiet corner of the internet</Text>
      <Text style={styles.hero}>of the chuds, by the chuds, for the chuds.</Text>
      <Text style={styles.lead}>A home for every kind of story, made for wandering, lingering, and finding your people.</Text>
      <Text style={styles.sectionTitle}>Featured Works</Text>
      <View style={styles.grid}>{library.map((book) => <BookCard key={book.id} book={book} />)}</View>
    </ScrollView>;
  }

<<<<<<< HEAD
  function BrowseScreen({ advancedOnly = false }) {
=======
  function BrowseScreen() {
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
    const [keyword, setKeyword] = useState("");
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("likes");
    const [ascending, setAscending] = useState(false);
    const [tags, setTags] = useState([]);
<<<<<<< HEAD
    const advanced = advancedOnly;
=======
    const [advanced, setAdvanced] = useState(false);
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
    const [titleWord, setTitleWord] = useState("");
    const [authorWord, setAuthorWord] = useState("");
    const [min, setMin] = useState("");
    const [max, setMax] = useState("");
    const [results, setResults] = useState(null);

    function applyBrowse() {
      const q = keyword.trim().toLowerCase();
      let next = library.filter((book) =>
        (!q || book.title.toLowerCase().includes(q) || (book.author || "").toLowerCase().includes(q)) &&
        (status === "all" || book.status === status) &&
        (!tags.length || tags.some((tag) => book.tags?.includes(tag)))
      );
      next.sort((a, b) => {
<<<<<<< HEAD
        const av = sort === "words" ? Number(bookStats(a).words || 0) : sort === "latest" ? Number(a.id) : Number(bookStats(a).hearts || 0);
        const bv = sort === "words" ? Number(bookStats(b).words || 0) : sort === "latest" ? Number(b.id) : Number(bookStats(b).hearts || 0);
=======
        const av = sort === "words" ? Number(a.words || 0) : sort === "latest" ? Number(a.id) : Number(a.hearts || 0);
        const bv = sort === "words" ? Number(b.words || 0) : sort === "latest" ? Number(b.id) : Number(b.hearts || 0);
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
        return ascending ? av - bv : bv - av;
      });
      setResults(next);
    }

    function applyAdvanced() {
      const minValue = Number(min) || 0;
      const maxValue = Number(max) || Infinity;
      setResults(library.filter((book) =>
        (!titleWord || book.title.toLowerCase().includes(titleWord.toLowerCase())) &&
        (!authorWord || (book.author || "").toLowerCase().includes(authorWord.toLowerCase())) &&
<<<<<<< HEAD
        Number(bookStats(book).words || 0) >= minValue && Number(bookStats(book).words || 0) <= maxValue
=======
        Number(book.words || 0) >= minValue && Number(book.words || 0) <= maxValue
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
      ));
    }

    return <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.sectionTitle}>{advanced ? "Advanced Search" : "Browse"}</Text>
<<<<<<< HEAD
=======
      <View style={styles.segment}>
        <Pressable style={[styles.segmentButton, !advanced && styles.segmentActive]} onPress={() => { setAdvanced(false); setResults(null); }}><Text>Browse</Text></Pressable>
        <Pressable style={[styles.segmentButton, advanced && styles.segmentActive]} onPress={() => { setAdvanced(true); setResults(null); }}><Text>Advanced</Text></Pressable>
      </View>
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
      {advanced ? <>
        <TextInput style={styles.input} value={titleWord} onChangeText={setTitleWord} placeholder="Title keywords" />
        <TextInput style={styles.input} value={authorWord} onChangeText={setAuthorWord} placeholder="Author name" />
        <TextInput style={styles.input} value={min} onChangeText={setMin} placeholder="Minimum word count" keyboardType="number-pad" />
        <TextInput style={styles.input} value={max} onChangeText={setMax} placeholder="Maximum word count" keyboardType="number-pad" />
        <Pressable style={styles.primary} onPress={applyAdvanced}><Text style={styles.primaryText}>Apply Filters</Text></Pressable>
      </> : <>
        <TextInput style={styles.input} value={keyword} onChangeText={setKeyword} placeholder="Search by title or author" />
        <Text style={styles.fieldLabel}>Status</Text>
        <View style={styles.options}>{["all", "ongoing", "completed", "dropped"].map((value) => <Pressable key={value} style={[styles.option, status === value && styles.optionActive]} onPress={() => setStatus(value)}><Text>{value}</Text></Pressable>)}</View>
        <Text style={styles.fieldLabel}>Sort</Text>
        <View style={styles.options}>{[{ key: "likes", label: "Likes" }, { key: "latest", label: "Latest" }, { key: "words", label: "Words" }].map((value) => <Pressable key={value.key} style={[styles.option, sort === value.key && styles.optionActive]} onPress={() => setSort(value.key)}><Text>{value.label}</Text></Pressable>)}</View>
        <Text style={styles.fieldLabel}>Type</Text>
        <View style={styles.options}><Pressable style={[styles.option, !ascending && styles.optionActive]} onPress={() => setAscending(false)}><Text>Descending</Text></Pressable><Pressable style={[styles.option, ascending && styles.optionActive]} onPress={() => setAscending(true)}><Text>Ascending</Text></Pressable></View>
        <Text style={styles.fieldLabel}>Tags</Text>
        <View style={styles.options}>{["Fiction", "Adventure", "Drama", "Science Fiction", "Romance", "Mystery", "Literary", "Fantasy"].map((tag) => <Pressable key={tag} style={[styles.option, tags.includes(tag) && styles.optionActive]} onPress={() => setTags((current) => current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag])}><Text>{tag}</Text></Pressable>)}</View>
        <Pressable style={styles.primary} onPress={applyBrowse}><Text style={styles.primaryText}>Search</Text></Pressable>
      </>}
      {results !== null && <>
        <Text style={styles.sectionTitle}>Search Results</Text>
        {results.length ? <View style={styles.grid}>{results.map((book) => <BookCard key={book.id} book={book} />)}</View> : <Text style={styles.muted}>No matching stories found.</Text>}
      </>}
    </ScrollView>;
  }

  function ShelvesScreen() {
    const [shelfTab, setShelfTab] = useState("history");
    return <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.sectionTitle}>Shelves</Text>
      <View style={styles.segment}>
        <Pressable style={[styles.segmentButton, shelfTab === "history" && styles.segmentActive]} onPress={() => setShelfTab("history")}><Text>History</Text></Pressable>
        <Pressable style={[styles.segmentButton, shelfTab === "lists" && styles.segmentActive]} onPress={() => setShelfTab("lists")}><Text>Reading Lists</Text></Pressable>
      </View>
<<<<<<< HEAD
=======
      {!loggedIn && <Text style={styles.notice}>Log in to keep and sync your shelves.</Text>}
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
      {shelfTab === "history" ? [1, 2].map((id) => {
        const book = library.find((item) => Number(item.id) === id);
        return book ? <Pressable key={id} style={styles.listRow} onPress={() => openBook(book)}><Text style={styles.cardTitle}>{book.title}</Text><Text style={styles.muted}>by {book.author}</Text></Pressable> : null;
      }) : <>
        <Pressable style={styles.primary} onPress={() => {
          if (!loggedIn) return Alert.alert("Login required", "Registered readers can create reading lists.");
          const next = [...lists, { name: `Reading list ${lists.length}`, icon: "📖", books: [] }];
          saveLists(next);
        }}><Text style={styles.primaryText}>+ Create Reading List</Text></Pressable>
        {lists.map((list, index) => <View key={index} style={styles.listRow}>
          <View><Text style={styles.cardTitle}>{list.icon} {list.name}</Text><Text style={styles.muted}>{list.books.length} stories</Text></View>
          {list.books.map((id) => {
            const book = library.find((item) => Number(item.id) === Number(id));
            return book ? <Pressable key={id} onPress={() => openBook(book)}><Text style={styles.inlineBook}>• {book.title}</Text></Pressable> : null;
          })}
        </View>)}
      </>}
    </ScrollView>;
  }

<<<<<<< HEAD
  // Render inline so App state updates keep the login TextInputs mounted.
  function ProfileScreen() {
=======
  function StudioScreen() {
    const [draft, setDraft] = useState(null);
    const [details, setDetails] = useState(EMPTY_DRAFT);
    const [chapterTitle, setChapterTitle] = useState("");
    const [chapterText, setChapterText] = useState("");
    const [musicUrl, setMusicUrl] = useState("");

    if (!loggedIn || user?.role !== "writer") return <ScrollView contentContainerStyle={styles.page}><Text style={styles.sectionTitle}>Writer Studio</Text><Text style={styles.notice}>A writer account is required.</Text></ScrollView>;

    function editDraft(item) {
      setDraft(item);
      setDetails({ title: item.title, synopsis: item.synopsis || "", tags: (item.tags || []).join(", "), status: item.status || "ongoing", cover_url: item.cover_url || item.cover || "", cover: item.cover || "" });
    }
    function createDraft() {
      const next = { id: Date.now(), ...EMPTY_DRAFT };
      const all = [...drafts, next];
      saveDrafts(all); editDraft(next);
    }
    async function pickCover() {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8 });
      if (!result.canceled) {
        try { const url = await uploadCover(result.assets[0]); setDetails((current) => ({ ...current, cover_url: url, cover: url })); }
        catch (err) { Alert.alert("Upload failed", err.message); }
      }
    }
    function saveDraftDetails() {
      if (!details.title.trim()) return Alert.alert("Required", "Book title is required.");
      const nextDraft = { ...draft, ...details, tags: details.tags.split(",").map((tag) => tag.trim()).filter(Boolean), chapters: draft.chapters || [] };
      const all = drafts.map((item) => String(item.id) === String(draft.id) ? nextDraft : item);
      saveDrafts(all); setDraft(nextDraft); Alert.alert("Saved", "Book details updated.");
    }
    function saveChapter() {
      if (!chapterTitle.trim() || !chapterText.trim()) return Alert.alert("Required", "Chapter title and content are required.");
      const chapter = { title: chapterTitle.trim(), text: chapterText.trim(), musicUrl: musicUrl.trim(), likes: 0, likedByUser: false, comments: [] };
      const next = { ...draft, chapters: [...(draft.chapters || []), chapter] };
      const all = drafts.map((item) => String(item.id) === String(draft.id) ? next : item);
      saveDrafts(all); setDraft(next); setChapterTitle(""); setChapterText(""); setMusicUrl("");
    }
    async function publishDraft() {
      if (!details.cover_url) return Alert.alert("Cover required", "Upload a cover image before publishing.");
      if (!draft.chapters?.length) return Alert.alert("Chapter required", "Write at least one chapter before publishing.");
      setLoading(true);
      try {
        const remote = await createBook({ title: details.title, synopsis: details.synopsis, status: details.status, tags: details.tags, cover_url: details.cover_url });
        const book = { ...remote, author: user.name || user.username, cover_url: details.cover_url, cover: details.cover_url, words: draft.chapters.reduce((sum, chapter) => sum + chapter.text.split(/\s+/).length, 0), hearts: 0 };
        setPublished((current) => [...current, book]);
        setLibrary((current) => [...current, book]);
        persist(STORAGE.library, [...library.filter((item) => item.id >= 1000), book]);
        const nextReader = { ...readerData, [book.id]: { title: details.title, chapters: draft.chapters } };
        saveReader(nextReader);
        saveDrafts(drafts.filter((item) => String(item.id) !== String(draft.id)));
        setDraft(null);
        Alert.alert("Published", "Your book has been published.");
      } catch (err) { Alert.alert("Publish failed", err.message); } finally { setLoading(false); }
    }

    return <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.sectionTitle}>Writer Studio</Text>
      {!draft ? <>
        <Pressable style={styles.primary} onPress={createDraft}><Text style={styles.primaryText}>+ Create Draft</Text></Pressable>
        {drafts.map((item) => <Pressable key={item.id} style={styles.listRow} onPress={() => editDraft(item)}><Text style={styles.cardTitle}>{item.title}</Text><Text style={styles.muted}>Draft · {item.chapters?.length || 0} chapters</Text></Pressable>)}
        {published.map((item) => <View key={item.id} style={styles.listRow}><Text style={styles.cardTitle}>{item.title}</Text><Text style={styles.muted}>Published</Text></View>)}
      </> : <>
        <Pressable onPress={() => setDraft(null)}><Text style={styles.back}>← Back to My Books</Text></Pressable>
        <TextInput style={styles.input} value={details.title} onChangeText={(title) => setDetails((current) => ({ ...current, title }))} placeholder="Title" />
        <TextInput style={[styles.input, styles.textArea]} value={details.synopsis} onChangeText={(synopsis) => setDetails((current) => ({ ...current, synopsis }))} placeholder="Synopsis" multiline />
        <TextInput style={styles.input} value={details.tags} onChangeText={(tags) => setDetails((current) => ({ ...current, tags }))} placeholder="Tags: romance, drama" />
        <View style={styles.options}>{["ongoing", "completed", "dropped"].map((status) => <Pressable key={status} style={[styles.option, details.status === status && styles.optionActive]} onPress={() => setDetails((current) => ({ ...current, status }))}><Text>{status}</Text></Pressable>)}</View>
        <Pressable style={styles.secondary} onPress={pickCover}><Text style={styles.primaryText}>Choose / Upload Cover</Text></Pressable>
        <Pressable style={styles.primary} onPress={saveDraftDetails}><Text style={styles.primaryText}>Save Book Details</Text></Pressable>
        <Text style={styles.sectionTitle}>Chapters</Text>
        {(draft.chapters || []).map((chapter, index) => <View key={index} style={styles.listRow}><Text style={styles.cardTitle}>{chapter.title}</Text><Text style={styles.muted}>{chapter.musicUrl ? "🎵 Song attached" : "No background music"}</Text></View>)}
        <TextInput style={styles.input} value={chapterTitle} onChangeText={setChapterTitle} placeholder="Chapter title" />
        <TextInput style={styles.input} value={musicUrl} onChangeText={setMusicUrl} placeholder="Background song URL (optional)" autoCapitalize="none" />
        <TextInput style={[styles.input, styles.textArea]} value={chapterText} onChangeText={setChapterText} placeholder="Write your chapter..." multiline />
        <Pressable style={styles.secondary} onPress={saveChapter}><Text style={styles.primaryText}>Save Chapter</Text></Pressable>
        <Pressable style={styles.primary} onPress={publishDraft} disabled={loading}><Text style={styles.primaryText}>{loading ? "Publishing..." : "Publish Book"}</Text></Pressable>
      </>}
    </ScrollView>;
  }

  function RequestsScreen() {
    const [bookTitle, setBookTitle] = useState("");
    const [requestText, setRequestText] = useState("");
    useEffect(() => { if (loggedIn) refreshAccount(); }, [loggedIn]);
    return <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.sectionTitle}>Reader / Writer Requests</Text>
      {!loggedIn ? <Text style={styles.notice}>Log in to send or manage requests.</Text> : <>
        {user?.role !== "writer" && <>
          <TextInput style={styles.input} value={bookTitle} onChangeText={setBookTitle} placeholder="Book title" />
          <TextInput style={[styles.input, styles.textArea]} value={requestText} onChangeText={setRequestText} placeholder="What would you like changed or published?" multiline />
          <Pressable style={styles.primary} onPress={() => submitRequest(bookTitle, requestText)} disabled={loading}><Text style={styles.primaryText}>{loading ? "Sending..." : "Send to Writer"}</Text></Pressable>
          <Pressable style={styles.secondary} onPress={refreshReaderRequests}><Text style={styles.primaryText}>Refresh</Text></Pressable>
          {requests.map((item) => <View key={item.id} style={styles.requestCard}><Text style={styles.cardTitle}>#{item.id}: {item.bookTitle}</Text><Text>{item.requestText}</Text><Text style={styles.status}>Status: {item.status}</Text></View>)}
        </>}
        {user?.role === "writer" && <>
          <Pressable style={styles.secondary} onPress={refreshAccount}><Text style={styles.primaryText}>Refresh Writer Requests</Text></Pressable>
          {writerRequests.map((item) => <View key={item.id} style={styles.requestCard}>
            <Text style={styles.cardTitle}>#{item.id}: {item.bookTitle}</Text><Text>{item.requestText}</Text><Text style={styles.muted}>From @{item.username} · {item.status}</Text>
            <View style={styles.row}>
              <Pressable disabled={busyId !== null || item.status !== "pending"} style={styles.primarySmall} onPress={() => writerUpdate(item.id, "approved")}><Text style={styles.primaryText}>Approve</Text></Pressable>
              <Pressable disabled={busyId !== null || item.status !== "pending"} style={styles.dangerSmall} onPress={() => writerUpdate(item.id, "rejected")}><Text style={styles.primaryText}>Reject</Text></Pressable>
            </View>
          </View>)}
        </>}
      </>}
      {!!error && <Text style={styles.error}>{error}</Text>}
    </ScrollView>;
  }

  function ProfileScreen() {
    useEffect(() => { if (loggedIn) refreshAccount(); }, [loggedIn]);
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
    return <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.sectionTitle}>{loggedIn ? "Profile" : registering ? "Register" : "Log in"}</Text>
      {!loggedIn ? <>
        {registering && <><TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Display name" /><TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" autoCapitalize="none" keyboardType="email-address" /></>}
        <TextInput style={styles.input} value={identifier} onChangeText={setIdentifier} placeholder="Username or email" autoCapitalize="none" />
        <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />
        <Pressable style={styles.primary} onPress={registering ? signUp : signIn} disabled={loading}><Text style={styles.primaryText}>{loading ? "Please wait..." : registering ? "Register" : "Log in"}</Text></Pressable>
        <Pressable onPress={() => setRegistering((value) => !value)}><Text style={styles.link}>{registering ? "Already registered? Log in" : "Create a new account"}</Text></Pressable>
      </> : <>
        <View style={styles.profileCard}><Text style={styles.cardTitle}>{user?.name || user?.username || "Chudwell user"}</Text><Text style={styles.muted}>@{user?.username}</Text><Text style={styles.status}>Role: {user?.role}</Text></View>
        <Text style={styles.sectionTitle}>Notifications</Text>
        {notifications.length ? notifications.map((item) => <View key={item.id} style={styles.listRow}><Text>{item.content}</Text></View>) : <Text style={styles.muted}>No notifications.</Text>}
        <Pressable style={styles.secondary} onPress={signOut}><Text style={styles.primaryText}>Log out</Text></Pressable>
      </>}
      {!!error && <Text style={styles.error}>{error}</Text>}
    </ScrollView>;
  }

  function BookDetail() {
<<<<<<< HEAD
    const book = bookStats(screen.book);
=======
    const book = screen.book;
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
    const cover = book.cover_url || (book.cover ? `${COVER_BASE}${book.cover.replace(/^\/+/, "")}` : "");
    const chapters = readerData[book.id]?.chapters || [];
    return <ScrollView contentContainerStyle={styles.page}>
      <Header title="Book details" back />
      {cover ? <Image source={{ uri: cover }} style={styles.detailCover} /> : <View style={[styles.detailCover, styles.coverFallback]} />}
      <Text style={styles.detailTitle}>{book.title}</Text>
      <Text style={styles.bookAuthor}>by {book.author || "Unknown author"}</Text>
      <Text style={styles.synopsis}>{book.synopsis}</Text>
      <Text style={styles.meta}>• {(book.status || "ongoing").toUpperCase()} · {(book.words || 0).toLocaleString()} words · ♡ {book.hearts || book.likes || 0}</Text>
      {chapters.length ? <Pressable style={styles.primary} onPress={() => setScreen({ type: "reader", bookId: Number(book.id), chapter: 0 })}><Text style={styles.primaryText}>Start Reading</Text></Pressable> : <Text style={styles.notice}>This book does not have published chapters yet.</Text>}
      {loggedIn && <Pressable style={styles.secondary} onPress={() => {
        const next = lists.map((list, index) => {
          const has = list.books.includes(Number(book.id));
          return index === 0 ? { ...list, books: has ? list.books.filter((id) => id !== Number(book.id)) : [...list.books, Number(book.id)] } : list;
        });
        saveLists(next); Alert.alert("Saved", "The book was updated in your Liked Books list.");
      }}><Text style={styles.primaryText}>♡ Add / Remove from Liked Books</Text></Pressable>}
    </ScrollView>;
  }

  function ReaderScreen() {
    const book = library.find((item) => Number(item.id) === Number(screen.bookId));
    const readerBook = readerData[screen.bookId];
    const chapters = readerBook?.chapters || [];
    const [chapterIndex, setChapterIndex] = useState(screen.chapter || 0);
    const [comment, setComment] = useState("");

    useEffect(() => {
      setChapterIndex(screen.chapter || 0);
    }, [screen.chapter, screen.bookId]);

    useEffect(() => {
      let mounted = true;
      async function playMusic() {
        if (soundRef.current) { await soundRef.current.unloadAsync(); soundRef.current = null; }
        const url = chapters[chapterIndex]?.musicUrl;
        if (!url) return;
        try {
          await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
          const { sound } = await Audio.Sound.createAsync({ uri: url }, { shouldPlay: true, isLooping: true, volume: 0.45 });
          if (mounted) soundRef.current = sound;
        } catch {}
      }
      playMusic();
      return () => { mounted = false; };
    }, [chapterIndex, screen.bookId]);

    const chapter = chapters[chapterIndex];
    if (!chapter) return <ScrollView contentContainerStyle={styles.page}><Header title="Reader" back /><Text style={styles.notice}>No chapters published yet.</Text></ScrollView>;

    function toggleLike() {
      const next = JSON.parse(JSON.stringify(readerData));
      const ch = next[screen.bookId].chapters[chapterIndex];
      ch.likedByUser = !ch.likedByUser;
      ch.likes = ch.likedByUser ? (ch.likes || 0) + 1 : Math.max(0, (ch.likes || 0) - 1);
      saveReader(next);
    }
    function addComment() {
      if (!comment.trim()) return;
      if (!loggedIn) return Alert.alert("Login required", "Log in to leave comments.");
      const next = JSON.parse(JSON.stringify(readerData));
      next[screen.bookId].chapters[chapterIndex].comments.push({ user: user?.name || user?.username || "You", text: comment.trim() });
      saveReader(next); setComment("");
    }

    return <ScrollView contentContainerStyle={styles.page}>
      <Header title={readerBook?.title || book?.title || "Reader"} back />
      <Text style={styles.readerChapter}>Chapter {chapterIndex + 1} of {chapters.length}</Text>
      <Text style={styles.detailTitle}>{chapter.title}</Text>
      {(chapter.text || "").split(/\n\s*\n/).map((paragraph, index) => <Text key={index} style={styles.readerText}>{paragraph}</Text>)}
      <View style={styles.row}>
        <Pressable disabled={chapterIndex === 0} style={[styles.secondarySmall, chapterIndex === 0 && styles.disabled]} onPress={() => setChapterIndex((value) => value - 1)}><Text style={styles.primaryText}>← Previous</Text></Pressable>
        <Pressable disabled={chapterIndex === chapters.length - 1} style={[styles.primarySmall, chapterIndex === chapters.length - 1 && styles.disabled]} onPress={() => setChapterIndex((value) => value + 1)}><Text style={styles.primaryText}>Next →</Text></Pressable>
      </View>
      <Pressable style={chapter.likedByUser ? styles.primary : styles.secondary} onPress={toggleLike}><Text style={styles.primaryText}>{chapter.likedByUser ? "♥ Liked" : "♡ Like"} · {chapter.likes || 0}</Text></Pressable>
      <Text style={styles.sectionTitle}>Comments</Text>
      {(chapter.comments || []).map((item, index) => <View key={index} style={styles.comment}><Text style={styles.cardTitle}>{item.user}</Text><Text>{item.text}</Text></View>)}
      {loggedIn ? <><TextInput style={[styles.input, styles.textArea]} value={comment} onChangeText={setComment} placeholder="Leave a comment..." multiline /><Pressable style={styles.primary} onPress={addComment}><Text style={styles.primaryText}>Post Comment</Text></Pressable></> : <Text style={styles.notice}>Log in to leave comments.</Text>}
    </ScrollView>;
  }

  const nav = [
<<<<<<< HEAD
    ["home", "🏠  Home"], ["advanced", "✎  Advanced Search"], ["browse", "🔎  Browse"],
    ...(loggedIn ? [["shelves", "📚  Shelves"]] : []),
=======
    ["home", "Home"], ["browse", "Browse"], ["shelves", "Shelves"],
    ["studio", "Studio"], ["requests", "Requests"], ["profile", "Profile"],
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
  ];

  return (
    <SafeAreaView style={styles.container}>
<<<<<<< HEAD
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <View style={styles.topbar}>
        <Text style={styles.brand}>chud<Text style={styles.brandAccent}>well</Text></Text>
        <View style={styles.topbarActions}>
          <Pressable accessibilityLabel="Toggle dark mode" style={styles.themeButton} onPress={() => setTheme((value) => value === "dark" ? "light" : "dark")}><Ionicons name="contrast-outline" size={21} color="#fff" /></Pressable>
          <Pressable accessibilityLabel="Notifications" style={styles.iconButton} onPress={async () => {
            if (!loggedIn) return Alert.alert("Log in to view notifications", "Sign in to see your Chudwell notifications.");
            try { setNotifications(await getNotifications()); } catch (err) { setError(err.message); }
            setNotificationsOpen(true);
          }}><Ionicons name="notifications-outline" size={25} color={theme === "dark" ? "#f5f2ef" : "#393637"} />{notifications.length > 0 && <View style={styles.badge} />}</Pressable>
          <Pressable accessibilityLabel="Profile" style={styles.iconButton} onPress={() => { setTab("profile"); setScreen(null); }}><Ionicons name="person-circle-outline" size={34} color={theme === "dark" ? "#f5f2ef" : "#393637"} /></Pressable>
          <Pressable accessibilityLabel="Open dashboard" style={styles.iconButton} onPress={() => setDrawerOpen(true)}><Ionicons name="menu-outline" size={30} color={theme === "dark" ? "#f5f2ef" : "#393637"} /></Pressable>
        </View>
      </View>
      {screen?.type === "book" ? <BookDetail /> : screen?.type === "reader" ? <ReaderScreen /> : (
        tab === "home" ? <HomeScreen /> :
        tab === "advanced" ? <BrowseScreen advancedOnly /> :
        tab === "browse" ? <BrowseScreen /> :
        tab === "shelves" && loggedIn ? <ShelvesScreen /> :
        ProfileScreen()
      )}
      <Modal visible={drawerOpen} transparent animationType="fade" onRequestClose={() => setDrawerOpen(false)}>
        <View style={styles.overlay}>
          <Pressable style={styles.scrim} onPress={() => setDrawerOpen(false)} />
          <View style={styles.drawer}>
            <View style={styles.drawerHeading}><Text style={styles.drawerTitle}>{loggedIn && user?.role === "writer" ? "Writer Dashboard" : loggedIn ? "Reader Dashboard" : "Dashboard"}</Text><Pressable onPress={() => setDrawerOpen(false)}><Text style={styles.closeIcon}>×</Text></Pressable></View>
            {nav.map(([key, label]) => <Pressable key={key} style={styles.drawerItem} onPress={() => { setTab(key); setScreen(null); setDrawerOpen(false); }}><Text style={styles.drawerLabel}>{label}</Text></Pressable>)}
          </View>
        </View>
      </Modal>
      <Modal visible={notificationsOpen} transparent animationType="fade" onRequestClose={() => setNotificationsOpen(false)}>
        <View style={[styles.overlay, styles.centerOverlay]}>
          <Pressable style={styles.scrim} onPress={() => setNotificationsOpen(false)} />
          <View style={styles.notificationModal}>
            <View style={styles.drawerHeading}><Text style={styles.drawerTitle}>Notifications</Text><Pressable onPress={() => setNotificationsOpen(false)}><Text style={styles.closeIcon}>×</Text></Pressable></View>
            {notifications.length ? notifications.map((item) => <View key={item.id} style={styles.notificationItem}><Text style={styles.bodyText}>{item.content}</Text></View>) : <Text style={styles.muted}>No notifications.</Text>}
          </View>
        </View>
      </Modal>
=======
      <StatusBar style="dark" />
      {screen?.type === "book" ? <BookDetail /> : screen?.type === "reader" ? <ReaderScreen /> : (
        tab === "home" ? <HomeScreen /> :
        tab === "browse" ? <BrowseScreen /> :
        tab === "shelves" ? <ShelvesScreen /> :
        tab === "studio" ? <StudioScreen /> :
        tab === "requests" ? <RequestsScreen /> : <ProfileScreen />
      )}
      {!screen && <View style={styles.nav}>{nav.map(([key, label]) => <Pressable key={key} style={styles.navItem} onPress={() => setTab(key)}><Text style={[styles.navText, tab === key && styles.navActive]}>{label}</Text></Pressable>)}</View>}
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
    </SafeAreaView>
  );
}

<<<<<<< HEAD
const createStyles = (theme) => {
  const c = theme === "dark"
    ? { bg: "#545454", header: "#545454", card: "#393637", line: "#766e6c", ink: "#f5f2ef", muted: "#e2d2ca", rose: "#df8b93", button: "#a85f68", input: "#f5f2ef", inputText: "#393637", silk: "#473d3d", danger: "#b11f1f" }
    : { bg: "#f5f2ef", header: "#e2d2ca", card: "#fffafa", line: "#d7c5be", ink: "#393637", muted: "#766e6c", rose: "#df8b93", button: "#a85f68", input: "#f2e8e3", inputText: "#393637", silk: "#e2d2ca", danger: "#b11f1f" };
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg }, text: { fontFamily: "PlusJakartaSans_500Medium", color: c.ink }, page: { padding: 16, paddingBottom: 30 }, homePage: { paddingTop: 58 },
    topbar: { minHeight: 76, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: c.header, borderBottomWidth: 1, borderBottomColor: c.line },
    brand: { fontFamily: "PlayfairDisplay_700Bold", fontSize: 28, fontWeight: "700", color: c.ink, letterSpacing: -1.4 }, brandAccent: { fontFamily: "PlayfairDisplay_700Bold_Italic", color: c.rose, fontStyle: "italic" },
    topbarActions: { flexDirection: "row", alignItems: "center", gap: 8 }, themeButton: { width: 42, height: 42, borderRadius: 22, backgroundColor: c.button, alignItems: "center", justifyContent: "center" }, iconButton: { minWidth: 34, height: 42, alignItems: "center", justifyContent: "center", position: "relative" }, badge: { position: "absolute", width: 8, height: 8, borderRadius: 4, backgroundColor: c.rose, top: 6, right: 3 },
    title: { fontFamily: "PlayfairDisplay_600SemiBold", fontSize: 30, fontWeight: "700", color: c.ink }, eyebrow: { fontFamily: "DMMono_400Regular", color: c.ink, letterSpacing: 1.2, fontSize: 10, marginBottom: 8, textTransform: "uppercase" },
    hero: { fontFamily: "PlayfairDisplay_600SemiBold", fontSize: 40, lineHeight: 42, color: c.ink, letterSpacing: -1.5, marginTop: 18, marginBottom: 21 }, lead: { fontFamily: "PlusJakartaSans_500Medium", fontSize: 16, color: c.muted, lineHeight: 28, marginBottom: 24 }, sectionTitle: { fontFamily: "PlayfairDisplay_600SemiBold", fontSize: 27, color: c.ink, marginTop: 12, marginBottom: 12 },
    grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }, bookCard: { width: "48%", marginBottom: 18 }, cover: { width: "100%", height: 210, borderRadius: 8, backgroundColor: c.silk }, coverFallback: { alignItems: "center", justifyContent: "center", backgroundColor: c.muted, padding: 12 }, coverText: { color: "#fff", fontWeight: "800", textAlign: "center" }, bookTitle: { fontFamily: "PlusJakartaSans_700Bold", fontSize: 16, fontWeight: "800", marginTop: 8, color: c.ink }, bookAuthor: { fontFamily: "PlusJakartaSans_500Medium", color: c.muted, marginTop: 3 }, meta: { fontFamily: "DMMono_400Regular", color: c.muted, fontSize: 11, marginTop: 6 },
    headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 }, headerTitle: { flex: 1, textAlign: "center", fontFamily: "PlayfairDisplay_600SemiBold", fontSize: 20, color: c.ink }, back: { color: c.button, fontWeight: "700", marginBottom: 8 },
    input: { fontFamily: "PlusJakartaSans_400Regular", color: c.inputText, backgroundColor: c.input, borderRadius: 8, borderWidth: 1, borderColor: c.line, padding: 12, marginBottom: 10 }, textArea: { minHeight: 110, textAlignVertical: "top" }, primary: { backgroundColor: c.button, borderRadius: 8, padding: 14, alignItems: "center", marginTop: 4, marginBottom: 8 }, secondary: { backgroundColor: c.silk, borderRadius: 8, padding: 14, alignItems: "center", marginTop: 4, marginBottom: 8, borderWidth: 1, borderColor: c.line }, primaryText: { fontFamily: "PlusJakartaSans_700Bold", color: "#fff", fontWeight: "700" }, segment: { flexDirection: "row", backgroundColor: c.silk, borderRadius: 8, marginBottom: 12, padding: 4 }, segmentButton: { flex: 1, alignItems: "center", padding: 10, borderRadius: 6 }, segmentActive: { backgroundColor: c.card }, fieldLabel: { fontFamily: "PlusJakartaSans_700Bold", fontWeight: "700", color: c.ink, marginTop: 8, marginBottom: 6 }, options: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 }, option: { borderWidth: 1, borderColor: c.line, backgroundColor: c.card, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 7, marginRight: 6, marginBottom: 6 }, optionActive: { backgroundColor: c.silk, borderColor: c.button }, muted: { fontFamily: "PlusJakartaSans_500Medium", color: c.muted }, notice: { backgroundColor: c.silk, borderRadius: 8, padding: 12, color: c.ink, marginVertical: 10 }, error: { color: c.danger, marginTop: 12 }, link: { color: c.button, textAlign: "center", fontWeight: "700", marginTop: 10 },
    listRow: { backgroundColor: c.card, borderRadius: 8, borderWidth: 1, borderColor: c.line, padding: 14, marginBottom: 10 }, cardTitle: { fontFamily: "PlusJakartaSans_700Bold", fontWeight: "800", color: c.ink, marginBottom: 4 }, inlineBook: { color: c.button, marginTop: 6 }, detailCover: { width: "100%", height: 320, borderRadius: 10, marginBottom: 12 }, detailTitle: { fontFamily: "PlayfairDisplay_600SemiBold", fontSize: 28, color: c.ink, marginBottom: 4 }, synopsis: { fontFamily: "PlusJakartaSans_500Medium", fontSize: 16, lineHeight: 26, marginVertical: 12, color: c.muted }, readerChapter: { fontFamily: "DMMono_400Regular", color: c.muted, marginBottom: 8 }, readerText: { fontFamily: "PlusJakartaSans_500Medium", fontSize: 17, lineHeight: 29, color: c.ink, marginBottom: 14 }, row: { flexDirection: "row", gap: 8, marginVertical: 10 }, primarySmall: { flex: 1, backgroundColor: c.button, borderRadius: 8, padding: 12, alignItems: "center" }, secondarySmall: { flex: 1, backgroundColor: c.silk, borderRadius: 8, padding: 12, alignItems: "center", borderWidth: 1, borderColor: c.line }, dangerSmall: { flex: 1, backgroundColor: c.danger, borderRadius: 8, padding: 12, alignItems: "center" }, disabled: { opacity: 0.45 }, comment: { backgroundColor: c.card, borderRadius: 8, borderWidth: 1, borderColor: c.line, padding: 12, marginBottom: 8 }, profileCard: { backgroundColor: c.card, borderRadius: 10, borderWidth: 1, borderColor: c.line, padding: 18, marginBottom: 10 }, status: { marginTop: 8, fontWeight: "700", color: c.ink }, requestCard: { backgroundColor: c.card, borderRadius: 8, borderWidth: 1, borderColor: c.line, padding: 14, marginTop: 10 },
    overlay: { flex: 1, flexDirection: "row", backgroundColor: "rgba(0,0,0,0.35)" }, centerOverlay: { alignItems: "center", justifyContent: "center" }, scrim: { ...StyleSheet.absoluteFillObject }, drawer: { width: "82%", maxWidth: 420, backgroundColor: c.card, padding: 22, paddingTop: 28, borderRightWidth: 1, borderColor: c.line }, drawerHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderBottomWidth: 1, borderBottomColor: c.line, paddingBottom: 16, marginBottom: 16 }, drawerTitle: { fontFamily: "PlayfairDisplay_600SemiBold", fontSize: 23, color: c.ink, fontWeight: "700" }, closeIcon: { fontSize: 32, lineHeight: 34, color: c.ink }, drawerItem: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: c.line }, drawerLabel: { fontFamily: "PlusJakartaSans_500Medium", fontSize: 17, color: c.ink }, notificationModal: { width: "90%", maxWidth: 520, backgroundColor: c.card, padding: 22, borderRadius: 12, borderWidth: 1, borderColor: c.line }, notificationItem: { backgroundColor: c.silk, borderRadius: 8, padding: 12, marginBottom: 8 }, bodyText: { fontFamily: "PlusJakartaSans_500Medium", color: c.ink },
  });
};
=======
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f7f1e8" },
  page: { padding: 16, paddingBottom: 30 },
  title: { fontSize: 30, fontWeight: "800", color: "#351f1a" },
  eyebrow: { color: "#806d64", letterSpacing: 1.2, fontSize: 12, marginBottom: 8 },
  hero: { fontFamily: "serif", fontSize: 34, lineHeight: 42, color: "#351f1a", marginBottom: 12 },
  lead: { color: "#806d64", lineHeight: 22, marginBottom: 20 },
  sectionTitle: { fontFamily: "serif", fontSize: 24, color: "#351f1a", marginTop: 12, marginBottom: 12 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  bookCard: { width: "48%", marginBottom: 18 },
  cover: { width: "100%", height: 210, borderRadius: 8, backgroundColor: "#d8cbbd" },
  coverFallback: { alignItems: "center", justifyContent: "center", backgroundColor: "#806d64", padding: 12 },
  coverText: { color: "#fff", fontWeight: "800", textAlign: "center" },
  bookTitle: { fontWeight: "800", marginTop: 8, color: "#351f1a" },
  bookAuthor: { color: "#806d64", marginTop: 3 },
  meta: { color: "#806d64", fontSize: 11, marginTop: 6 },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  headerTitle: { flex: 1, textAlign: "center", fontFamily: "serif", fontSize: 20, color: "#351f1a" },
  back: { color: "#6d3f35", fontWeight: "700", marginBottom: 8 },
  input: { backgroundColor: "#fff", borderRadius: 8, borderWidth: 1, borderColor: "#d8cbbd", padding: 12, marginBottom: 10 },
  textArea: { minHeight: 110, textAlignVertical: "top" },
  primary: { backgroundColor: "#6d3f35", borderRadius: 8, padding: 14, alignItems: "center", marginTop: 4, marginBottom: 8 },
  secondary: { backgroundColor: "#806d64", borderRadius: 8, padding: 14, alignItems: "center", marginTop: 4, marginBottom: 8 },
  primaryText: { color: "#fff", fontWeight: "700" },
  segment: { flexDirection: "row", backgroundColor: "#eadfd1", borderRadius: 8, marginBottom: 12, padding: 4 },
  segmentButton: { flex: 1, alignItems: "center", padding: 10, borderRadius: 6 },
  segmentActive: { backgroundColor: "#fff" },
  fieldLabel: { fontWeight: "700", color: "#351f1a", marginTop: 8, marginBottom: 6 },
  options: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  option: { borderWidth: 1, borderColor: "#d8cbbd", backgroundColor: "#fff", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 7, marginRight: 6, marginBottom: 6 },
  optionActive: { backgroundColor: "#ead0b8", borderColor: "#6d3f35" },
  muted: { color: "#806d64" },
  notice: { backgroundColor: "#eadfd1", borderRadius: 8, padding: 12, color: "#351f1a", marginVertical: 10 },
  error: { color: "#b11f1f", marginTop: 12 },
  link: { color: "#6d3f35", textAlign: "center", fontWeight: "700", marginTop: 10 },
  listRow: { backgroundColor: "#fff", borderRadius: 8, borderWidth: 1, borderColor: "#d8cbbd", padding: 14, marginBottom: 10 },
  cardTitle: { fontWeight: "800", color: "#351f1a", marginBottom: 4 },
  inlineBook: { color: "#6d3f35", marginTop: 6 },
  detailCover: { width: "100%", height: 320, borderRadius: 10, marginBottom: 12 },
  detailTitle: { fontFamily: "serif", fontSize: 28, color: "#351f1a", marginBottom: 4 },
  synopsis: { lineHeight: 22, marginVertical: 12, color: "#4a3732" },
  readerChapter: { color: "#806d64", marginBottom: 8 },
  readerText: { fontFamily: "serif", fontSize: 17, lineHeight: 28, color: "#351f1a", marginBottom: 14 },
  row: { flexDirection: "row", gap: 8, marginVertical: 10 },
  primarySmall: { flex: 1, backgroundColor: "#6d3f35", borderRadius: 8, padding: 12, alignItems: "center" },
  secondarySmall: { flex: 1, backgroundColor: "#806d64", borderRadius: 8, padding: 12, alignItems: "center" },
  dangerSmall: { flex: 1, backgroundColor: "#b11f1f", borderRadius: 8, padding: 12, alignItems: "center" },
  disabled: { opacity: 0.45 },
  comment: { backgroundColor: "#fff", borderRadius: 8, borderWidth: 1, borderColor: "#d8cbbd", padding: 12, marginBottom: 8 },
  profileCard: { backgroundColor: "#fff", borderRadius: 10, borderWidth: 1, borderColor: "#d8cbbd", padding: 18, marginBottom: 10 },
  status: { marginTop: 8, fontWeight: "700", color: "#351f1a" },
  requestCard: { backgroundColor: "#fff", borderRadius: 8, borderWidth: 1, borderColor: "#d8cbbd", padding: 14, marginTop: 10 },
  nav: { height: 66, flexDirection: "row", borderTopWidth: 1, borderTopColor: "#d8cbbd", backgroundColor: "#fff" },
  navItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  navText: { color: "#806d64", fontSize: 11 },
  navActive: { color: "#6d3f35", fontWeight: "800" },
});
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08
