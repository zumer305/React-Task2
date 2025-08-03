
import Product from './Product';
function ProductTab() {
    let options=["Good","Bad", "Excellent"];
        let options2= {a:"Good", b:"Bad"};
  return (
     <>
   
    <Product title="Phone" price={3000000}/>
     {/* features={options} features2={options2}/> */}
<Product title="Phone" price={30}/>
<Product title="Phone" price={4540}/>
 
 
     </>
  );
}

export default ProductTab;
