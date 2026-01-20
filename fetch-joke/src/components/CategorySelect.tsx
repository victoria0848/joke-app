import styles from "./CategorySelect.module.scss";

interface Props {
  categories: string[];
  selected: string;
  onChange: (value: string) => void;
}

export default function CategorySelect({ categories, selected, onChange }: Props) {
  return (
    <select
      className={styles.select}
      value={selected}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="random">Random</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat.charAt(0).toUpperCase() + cat.slice(1)}
        </option>
      ))}
    </select>
  );
}