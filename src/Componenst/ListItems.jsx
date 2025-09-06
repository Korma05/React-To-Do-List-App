import { memo } from "react";
import Items from "./Items";
const ListItems = ({ items, onToggleItem, removeItem }) => {
  return (
    <ul className="ListItems">
      {items.map((item) => {
        const { id, description, selected } = item;
        return (
          <Items
            removeItem={removeItem}
            onToggleItem={onToggleItem}
            key={id}
            id={id}
            description={description}
            selected={selected}
          />
        );
      })}
    </ul>
  );
};

export default memo(ListItems);
