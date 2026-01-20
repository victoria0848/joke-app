import { useEffect, useState } from "react";
import styles from "./App.module.scss";

import { Joke } from "./types/Joke";
import JokeCard from "./components/JokeCard";
import CategorySelect from "./components/CategorySelect";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("random");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [loading, setLoading] = useState(false);

  // Hent kategorier én gang
  useEffect(() => {
    fetch("https://official-joke-api.appspot.com/types")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  // Hent joke når kategori ændres
  useEffect(() => {
    fetchJoke();
  }, [selectedCategory]);

  const fetchJoke = async () => {
    setLoading(true);

    const url =
      selectedCategory === "random"
        ? "https://official-joke-api.appspot.com/random_joke"
        : `https://official-joke-api.appspot.com/jokes/${selectedCategory}/random`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      setJoke(selectedCategory === "random" ? data : data[0]);
    } catch (error) {
      console.error("Kunne ikke hente joke", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${styles.app} ${styles[theme]}`}>
      <ThemeToggle theme={theme} setTheme={setTheme} />

      <h1>😂 Joke App</h1>

      <CategorySelect
        categories={categories}
        selected={selectedCategory}
        onChange={setSelectedCategory}
      />

      {loading && <p>Henter joke...</p>}

      {joke && !loading && <JokeCard key={joke.id} joke={joke} />}

      <button className={styles.button} onClick={fetchJoke}>
        Hent ny joke
      </button>
    </div>
  );
}

export default App;