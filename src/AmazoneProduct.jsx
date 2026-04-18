import './AmazoneProduct.css';
import Price from './Price.jsx';
export default function AmazoneProduct({title,idx}){
    let oldPrices=["4000","6000","2000","500"];
        let newPrices=["3500","5000","1800","400"];
        let description=[["8,000 DPI","5 progrmable device"]
        ,["intutive surface","Desingned for Samsung"],
        ["desinged for Macbook","Wireless"],
        ["Time is money",'Play cricket'],
        ];
    return (
        
     <div className="AmazoneProduct">
        <h2>{title}</h2>
        <h5>{description[idx][0]}</h5>
        <h5>{description[idx][1]}</h5>
        <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    )
}   