import "./Product.css";
function Product({ title, price = 1 }) {
  // let isDiscount = price > 3000 ? "Discount of 5%" : "";
  let name = "zumer";
  let isDiscount=price > 30000 ;
  // const list=features.map((feature) => <li>{feature}</li> )
let styles= {backgroundColor: isDiscount ?"yellow" : ""};
  return (
    <div className="Product"  style={styles}> 
      <p>Hi, I am {title}</p>
      <p> price is : {price}</p>
{ isDiscount  && <p>"Discount of 5%"</p> }

     {/* { price > 3000 ?   <p>"Discount of 5%"</p> : "null"} */}
      {/* <p>{features.map((feature) => <li>{feature}</li> )}</p>
   <p>{features2.a}</p> */}
    </div>
  );
}

export default Product;
