
import React, { useState } from "react";
import "./createnotes.css";
import Swal from "sweetalert2";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateNotes = () => {

  const [imageid, setImageid] = useState("");
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");

  const navigate = useNavigate();


  const addbook = async () => {
    try {

      const response = await axios.post(
        "http://localhost:5000/create",
        {
          imageid,
          name,
          author,
          price,
        }
      );


      Swal.fire({
        title: "Book Added",
        text: response.data,
        icon: "success",
      });


      navigate("/body");


    } catch (e) {

      Swal.fire({
        title: "Error",
        text: e.response?.data || e.message,
        icon: "error",
      });

    }
  };



  return (

    <div 
      className="book-creation-main-container"
      style={{
        position:"relative"
      }}
    >


      {/* Back Button */}
      <button
  onClick={() => navigate("/body")}
  style={{
    position: "absolute",
    top: "10px",
    left: "10px",
    padding: "9px 15px",
    background: "linear-gradient(135deg, #b6bbd0, #764ba2)",
    color: "white",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    boxShadow: "0 5px 12px rgba(0,0,0,0.25)",
    transition: "0.3s",
    width:"100px",
  }}
  onMouseOver={(e) => {
    e.target.style.transform = "scale(1.05)";
  }}
  onMouseOut={(e) => {
    e.target.style.transform = "scale(1)";
  }}
>
  ⬅ Back
</button>


      <h1 style={{color:"white"}}>
        Create Book
      </h1>



      <input
        type="text"
        placeholder="Image ID"
        value={imageid}
        onChange={(e)=>setImageid(e.target.value)}
      />



      <input
        type="text"
        placeholder="Book Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />



      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e)=>setAuthor(e.target.value)}
      />



      <input
        type="text"
        placeholder="Price"
        value={price}
        onChange={(e)=>setPrice(e.target.value)}
      />



      <button 
        onClick={addbook}
      >
        Add Book
      </button>


    </div>

  );
};


export default CreateNotes;