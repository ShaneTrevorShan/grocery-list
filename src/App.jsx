import { useState } from 'react';
import Button from "react-bootstrap/Button";

const initialItems = [
  "Milk",
  "Bread",
  "Eggs"
];

function App() {
  const [items, setItems] = useState(initialItems);

  function markBought(index) {
    const updatedItems = items.map((item, i) => {
      if (i === index) {
        if (item.startsWith("✓ ")) {
          return item;
        } else {
          return `✓ ${item}`;
        }
      }
      return item;
    });
    setItems(updatedItems);
  }

  function resetList() {
    setItems(initialItems);
  }

  return (
    <div>
      <h1>Grocery List</h1>

      {items.map((item, index) => (
        <div key={index}>
          <p>{item}</p>
          <Button onClick={() => markBought(index)}>Bought</Button>
        </div>
      ))}
      <Button onClick={resetList}>Reset</Button>
    </div>
  )
}



export default App;
