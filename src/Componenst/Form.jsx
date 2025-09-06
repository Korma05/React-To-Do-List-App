import { memo } from "react";

const Form = ({ description, setDescription, onAddItem }) => {
  function handleSubmit(e) {
    e.preventDefault();
    if (!description) {
      return alert("You must Add a Value");
    }
    const newItem = {
      id: Date.now(),
      description, // description = description;
      selected: false,
    };
    onAddItem(newItem);
    setDescription("");
  }
  return (
    <form className="Form" onSubmit={handleSubmit}>
      <div className="formControl">
        <input
          type="text"
          placeholder="Enter a Task"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
          }}
        />
        <button type="submit">Add</button>
      </div>
    </form>
  );
};

export default memo(Form);
