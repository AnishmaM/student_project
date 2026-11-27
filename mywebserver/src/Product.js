import Productcard from "./Productcard";
function Product() {
  return (
   <div className="maindiv"><div>
      <h2>Product List</h2>
      <Productcard
        name="Headphones"
        price="₹1,999"
        image="https://m.media-amazon.com/images/I/71-TQ1oSm+L._AC_SL1500_.jpg"
      />
      <Productcard
        name="Smart Watch"
        price="₹2,999" 
        image="https://th.bing.com/th/id/OIP.Gr3XILNljoc1o27KGMKB0QHaFj?w=300&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1"
      />
    </div></div>
  );
}
export default Product;
