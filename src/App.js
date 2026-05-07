import { useEffect, useState } from "react";
import Mobile from "./Mobile";
import "./App.css";

const App = () => {

  const [mobiles, setProducts] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");

  const [search, setSearch] = useState("");




  const handleTitle = (e) => {
    setTitle(e.target.value);
  };



  const handleDescription = (e) => {
    setDescription(e.target.value);
  };



  const handlePrice = (e) => {
    setPrice(e.target.value);
  };



  const handleImage = (e) => {
    setImage(e.target.value);
  };



  const handleCategory = (e) => {
    setCategory(e.target.value);
  };



  const handleSearch = (e) => {
    setSearch(e.target.value);
  };





  const handleAdd = () => {

    const newProduct = {

      id: mobiles.length + 1,

      title: title,

      description: description,

      price: price,

      category: {
        name: category
      },

      images: [image]

    };



    setProducts([...mobiles, newProduct]);



    setTitle("");
    setDescription("");
    setPrice("");
    setCategory("");
    setImage("");

  };






  const handleRemove = (id) => {

    setProducts(

      mobiles.filter((p) => p.id !== id)

    );

  };






  const handleUpdate = (id, updatedPrice) => {

    setProducts(

      mobiles.map((p) =>

        p.id === id

          ? { ...p, price: updatedPrice }

          : p

      )

    );

  };






  useEffect(() => {

    fetch("https://api.escuelajs.co/api/v1/products")

      .then((res) => res.json())

      .then((data) => {

        setProducts(data);

      })

      .catch((e) => console.log(e));

  }, []);






  const filterProducts = mobiles.filter((p) =>

    p.category?.name
      ?.toLowerCase()
      .includes(search.toLowerCase())

  );






  return (

    <>

      <div className="form-container">

        <input
          type="text"
          placeholder="Enter the Title"
          value={title}
          onChange={handleTitle}
        />



        <input
          type="text"
          placeholder="Enter the Description"
          value={description}
          onChange={handleDescription}
        />



        <input
          type="text"
          placeholder="Enter the Price"
          value={price}
          onChange={handlePrice}
        />



        <input
          type="text"
          placeholder="Enter the Category"
          value={category}
          onChange={handleCategory}
        />



        <input
          type="text"
          placeholder="Enter the Image URL"
          value={image}
          onChange={handleImage}
        />



        <button onClick={handleAdd}>
          Add Product
        </button>





        <input
          type="text"
          placeholder="Search by category"
          value={search}
          onChange={handleSearch}
        />

      </div>






      <div className="container">

        {

          filterProducts.map((p) => (

            <Mobile
              key={p.id}
              id={p.id}
              title={p.title}
              description={p.description}
              price={p.price}
              category={p.category?.name}
              image={p.images?.[0]}
              remove={() => handleRemove(p.id)}
              update={handleUpdate}
            />

          ))

        }

      </div>

    </>

  );
};

export default App;