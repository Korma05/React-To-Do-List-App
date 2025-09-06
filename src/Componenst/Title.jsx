import { memo } from "react";

const Title = () => {
  return (
    <div className="Title">
      <h2>To-Do List</h2>
      <img src="/to-do-list-svgrepo-com.svg" alt="" />
    </div>
  );
};

export default memo(Title);
