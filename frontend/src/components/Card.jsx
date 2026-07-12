import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  // Get all cart items
  const allcartitems = async () => {
    try {
      const response = await axios.get("http://localhost:5000/getcard");
      setData(response.data);
    } catch (e) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    allcartitems();
  }, []);


  // Total Amount (Free items ignored)
  const totalamount = data.reduce((total, item) => {
    const price = String(item.price).trim().toLowerCase();

    if (price === "free" || price === "₹free") {
      return total;
    }

    const numberPrice = Number(price.replace("₹", ""));

    return total + (isNaN(numberPrice) ? 0 : numberPrice);
  }, 0);



  // Delete cart item
  const deleteCartItem = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/cart/delete/${id}`
      );

      setData(
        data.filter((item) => item._id !== id)
      );

      Swal.fire({
        title: "Deleted!",
        text: "Item removed from cart.",
        icon: "success",
        timer: 1200,
        showConfirmButton: false,
      });

    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Unable to delete item.",
        icon: "error",
      });
    }
  };



  // Payment
  const handlePayment = async () => {
    try {

      await axios.delete(
        "http://localhost:5000/clearall"
      );

      setData([]);

      await Swal.fire({
        title: "Order Successful!",
        text: `Your payment of ₹${totalamount} has been completed successfully.`,
        icon: "success",
        confirmButtonText: "OK",
      });

      navigate("/body");

    } catch (error) {

      Swal.fire({
        title: "Error",
        text: "Unable to complete payment.",
        icon: "error",
      });

    }
  };



  return (
    <div style={styles.page}>

      <button
        onClick={() => navigate("/body")}
        style={styles.backButton}
      >
        ⬅ Back
      </button>


      <h1 style={styles.title}>
        🛒 All Cart Items
      </h1>



      <div style={styles.container}>


        {
          data.length > 0 ? (

            data.map((item) => (

              <div
                key={item._id}
                style={styles.card}
              >


                <div style={styles.bookInfo}>


                  <img
                    src={item.imageid}
                    alt={item.name}
                    style={styles.image}
                  />


                  <div>

                    <h2 style={styles.name}>
                      {item.name}
                    </h2>


                    <h4 style={styles.author}>
                      Author : {item.author}
                    </h4>


                  </div>


                </div>




                <div style={styles.rightSection}>


                  <h2 style={styles.price}>

                    {
                      String(item.price).trim().toLowerCase() === "free" ||
                      String(item.price).trim().toLowerCase() === "₹free"
                        ? "Free"
                        : `₹${String(item.price).replace("₹", "")}`
                    }

                  </h2>



                  <button
                    style={styles.deleteButton}
                    onClick={() =>
                      deleteCartItem(item._id)
                    }
                  >
                    🗑 Delete
                  </button>


                </div>


              </div>

            ))

          ) : (

            <h2 style={{color:"white"}}>
              Cart is empty
            </h2>

          )
        }




        <div style={styles.totalBox}>


          <h2>
            Total Amount : ₹ {totalamount}
          </h2>



          <button
            onClick={handlePayment}
            style={styles.paymentButton}
          >
            💳 Proceed to Payment
          </button>


        </div>


      </div>


    </div>
  );
};




const styles = {


  page:{
    minHeight:"100vh",
    padding:"40px 20px",
    position:"relative",
  },


  backButton:{
    position:"absolute",
    top:"20px",
    left:"20px",
    padding:"7px 14px",
    background:"linear-gradient(135deg,#667eea,#764ba2)",
    color:"white",
    border:"none",
    borderRadius:"20px",
    cursor:"pointer",
    fontSize:"13px",
    fontWeight:"bold",
    boxShadow:"0 5px 12px rgba(0,0,0,0.3)",
  },


  title:{
    textAlign:"center",
    color:"white",
    fontSize:"42px",
    marginBottom:"40px",
  },


  container:{
    display:"flex",
    flexDirection:"column",
    alignItems:"center",
    gap:"25px",
  },


  card:{
    width:"80%",
    background:"white",
    padding:"20px",
    borderRadius:"20px",
    display:"flex",
    justifyContent:"space-between",
    alignItems:"center",
    boxShadow:"0 10px 25px rgba(0,0,0,0.25)",
  },


  bookInfo:{
    display:"flex",
    alignItems:"center",
    gap:"25px",
  },


  image:{
    height:"160px",
    width:"120px",
    objectFit:"cover",
    borderRadius:"12px",
  },


  name:{
    color:"#2c3e50",
    fontSize:"26px",
  },


  author:{
    color:"#777",
    fontSize:"18px",
  },


  rightSection:{
    display:"flex",
    flexDirection:"column",
    alignItems:"center",
    gap:"15px",
  },


  price:{
    color:"#16a085",
    fontSize:"28px",
    fontWeight:"bold",
  },


  deleteButton:{
    background:"crimson",
    color:"white",
    border:"none",
    padding:"10px 20px",
    borderRadius:"8px",
    cursor:"pointer",
    fontWeight:"bold",
  },


  totalBox:{
    width:"80%",
    padding:"20px",
    background:"linear-gradient(135deg,#141e30,#243b55)",
    color:"white",
    borderRadius:"15px",
    textAlign:"right",
    boxShadow:"0 10px 20px rgba(0,0,0,0.3)",
  },


  paymentButton:{
    marginTop:"20px",
    padding:"12px 25px",
    background:"linear-gradient(135deg,#00b09b,#96c93d)",
    color:"white",
    border:"none",
    borderRadius:"10px",
    fontSize:"16px",
    fontWeight:"bold",
    cursor:"pointer",
  },


};


export default Cart;