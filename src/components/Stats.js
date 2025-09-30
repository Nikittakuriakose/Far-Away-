export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        <em>Start adding some items to tour packing list 🚀</em>
      </p>
    );

  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);

  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You got everything! Ready to go✈️"
          : ` 👜 You have ${numItems} ${
              numItems > 1 ? "items" : "item"
            } on your list,
        and you already packed ${numPacked} ${
              numPacked > 1 ? "items" : "item"
            } (
        ${percentage}%).`}
      </em>
    </footer>
  );
}
