import { memo } from "react";
import { Check } from "lucide-react";

const Items = ({ id, description, selected, onToggleItem, removeItem }) => {
  return (
    <li className="list-item">
      <div className="align">
        <label className="custom-checkbox">
          <input
            className="inp"
            type="checkbox"
            onClick={() => onToggleItem(id)}
          />
          {selected ? <Check /> : <span className="checkmark"></span>}
        </label>
        <span className={`description ${selected && "selected"}`}>
          {description}
        </span>
      </div>
      <button className="btn-close" onClick={() => removeItem(id)}>
        &times;
      </button>
    </li>
  );
};

export default memo(Items);
