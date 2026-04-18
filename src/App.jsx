import { useState } from 'react'
import './App.css';

// import Product from './Product.jsx';
// let options=["fast","secure","optimized"];
// import Activity from './Activity.jsx';

// function App() {
//   return (
//     <>
//     <Product title="Laptop" price={60000} features={options} features2={{name:'Rammilan',Branch:'CSE'}} />
//     {/* <Product title="Mobile"  price={50000} features2={{name:'Rammilan',Branch:'CSE'}} />
//     <Product title="Car"  price={600000}/> */}

     
//     </>
//   )
// }
//++++++++++++++++++++++++++++++++++++++++++++
//for conditonal statement
// function App() {
//   return (
//     <>
//     {/* <Product title="Laptop" price={60000}  />
//     <Product title="Mobile"  price={50000}  />
//     <Product title="Car"  price={600000}/> */}
//    <Activity textcolor="blue" username="Rammilan lodhi" />
//    <Activity textcolor="yellow"username="Mohit"/>
//    <Activity textcolor="pink" username="Rampal"/>
     
//     </>
//   )
// }
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++
import AmazoneProductTab from './AmazoneProductTab.jsx';
 
function App(){
  let styles={textAlign:"center"};
  return (
    <>
    <h2 style={styles}>Blockbuster deal | shop now</h2>
    <AmazoneProductTab/>
    
    </>
  )
}

export default App
