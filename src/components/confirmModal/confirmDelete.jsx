import React from "react";

const confirmDelete = () => {
  return (
    <div>
      <h1>Are you sure to delete the item?</h1>
      <form>
        <button>Cancel</button>
        <button>I'm sure!</button>
      </form>
    </div>
  );
};

export default confirmDelete;
