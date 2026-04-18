import './Product.css';
//array and object using map
// export default function Product({title,price,features,features2}){
   
//   return (
//     <div className="Product">
      
//         <h2>{title}</h2>
//         <h5>Price: {price}</h5>
//         <p> {features.map((feature)=><li>{feature}</li>)}</p>
//         <h3>{features2.name}</h3>
//     </div>
//   ) 
// }
//++++++++++++++++++++++++++++++++++++++++++++++++++

export default function Product({title,price}){
    // let styles={backgroundColor:price>50000&&"yellow"};
   return (
    <div className="Product" style={{backgroundColor:price>50000&& "yellow"}}>
        <h2>{title}</h2>
        <h5>Price: {price}</h5>
        {price>50000 && <p id='discount'>Discount 5%</p>}
    </div>
   )
    }
  
