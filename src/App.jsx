import { memo, useEffect, useState } from "react";
import Title from "./Componenst/Title";
import Form from "./Componenst/Form";
import ListItems from "./Componenst/ListItems";

const App = () => {
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem("items");
    return savedItems ? JSON.parse(savedItems) : [];
  });
  const [description, setDescription] = useState("");
  function handleAddItem(item) {
    setItems((prevItem) => [...prevItem, item]);
  }
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  function handleToggleItem(id) {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  }
  function removeItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  console.log(items);
  return (
    <div id="App">
      <div className="container">
        <div className="todolist">
          <Title />
          <Form
            description={description}
            setDescription={setDescription}
            onAddItem={handleAddItem}
          />
          <ListItems
            items={items}
            onToggleItem={handleToggleItem}
            removeItem={removeItem}
          />
        </div>
      </div>
    </div>
  );
};

export default memo(App);
