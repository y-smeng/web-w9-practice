import React from "react";

export default function StuffForm({ onAdd }) {
  const [name, setName] = React.useState("");
  const [price, setPrice] = React.useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (!name || !price) return;
    onAdd({ name, price: Number(price) });
    setName("");
    setPrice("");
  }

  return (
    <form className="stuff-form" onSubmit={handleAdd}>
      <p>Stuff name</p>
      <input
        type="text"
        placeholder="Banana"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>Stuff price</p>
      <input
        type="number"
        placeholder="15"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">Add Stuff</button>
    </form>
  );
}
