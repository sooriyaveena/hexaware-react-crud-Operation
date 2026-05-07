import { useState } from "react";
import "./App.css";

const Mobile = ({
  id,
  title,
  description,
  price,
  category,
  image,
  remove,
  update
}) => {

  const [newPrice, setNewPrice] = useState("");



  return (

    <div className="product-card">
      <h2>{id}</h2>
      <h2>{title}</h2>
      <p>{description}</p>
      <h2>Price: ${price}</h2>
      <p>Category: {category}</p>
      <img src={image} alt={title} />
      <button onClick={remove}>
        Remove
      </button>
      <input
        type="text"
        placeholder="Enter new price"
        onChange={(e) => setNewPrice(e.target.value)}
      />
      <button onClick={() => update(id, newPrice)}>
        Update
      </button>

    </div>

  );
};

export default Mobile;