import React, { useEffect, useState } from "react";
import "./body.css";
import { Link } from "react-router";
import axios from "axios";
import Swal from "sweetalert2";

const Body = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  // Get all books
  const allnotesfun = async () => {
    try {
      const allnotedata = await axios.get("http://localhost:5000/getall");

      console.log(allnotedata.data);
      setData(allnotedata.data);
    } catch (e) {
      console.log(e.message);
    }
  };

  // Add book to cart
  const addItemsInCart = async (book) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/cardcreate",
        {
          imageid: book.imageid,
          name: book.name,
          author: book.author,
          price: book.price,
        }
      );

      Swal.fire({
        title: "Added",
        text: response.data,
        icon: "success",
      });
    } catch (e) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    allnotesfun();
  }, []);

  // Filter books by name, author, or price
  const filteredBooks = data.filter((book) => {
    const searchText = search.toLowerCase();

    return (
      book.name.toLowerCase().includes(searchText) ||
      book.author.toLowerCase().includes(searchText) ||
      book.price.toString().includes(searchText)
    );
  });

  return (
    <>
      <div className="logout-box">
        <div>
          <input
            type="text"
            placeholder="Search by book name, author or price"
            className="searchbar"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="createbutton-style">
            <Link to="/create">Create</Link>

            <span
              style={{
                color: "#fff",
                fontSize: "20px",
                fontWeight: "bold",
              }}
            >
              +
            </span>
          </button>

          <button className="cart-button-style">
            <Link to="/cart">Cart 🛒</Link>
          </button>

          <button className="logout-style">
            <Link to="/">Logout</Link>
          </button>
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <h1 style={{ color: "whitesmoke" }}>All Notebooks</h1>
      </div>

      <div className="card-container">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((element, index) => (
            <div className="card" key={index}>
              <img
                src={element.imageid}
                alt="book"
                className="img-style-book"
              />

              <h4
                style={{
                  color: "red",
                  fontSize: "20px",
                }}
              >
                {element.name}
              </h4>

              <h3>
                Author :
                <span style={{ color: "green" }}>
                  {element.author}
                </span>
              </h3>

              <div className="price-row-style">
                <p>
                  <b>Price :</b> {element.price}
                </p>

                <button
                  className="add-to-cart-style"
                  onClick={() => addItemsInCart(element)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        ) : (
          <h2
            style={{
              color: "white",
              textAlign: "center",
              width: "100%",
            }}
          >
            No books found.
          </h2>
        )}
      </div>
    </>
  );
};

export default Body;