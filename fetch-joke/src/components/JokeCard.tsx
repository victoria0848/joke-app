import type { Joke } from '../types/Joke';
import styles from "./JokeCard.module.scss";

interface Props {
  joke: Joke;
}

export default function JokeCard({ joke }: Props) {
  return (
    <div className={styles.card}>
      <p className={styles.setup}>{joke.setup}</p>
      <p className={styles.punchline}>{joke.punchline}</p>
    </div>
  );
}