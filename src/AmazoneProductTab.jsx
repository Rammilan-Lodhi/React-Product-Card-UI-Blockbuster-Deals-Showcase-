import AmazoneProduct from './AmazoneProduct.jsx';
export default function AmazoneProductTab(){
    let styles={
        display:"flex",
        flexWrap:"wrap",
        justifyContent:"center",
        alignItems:"center",
    };
    return(
         <div style={styles}>
           
    <AmazoneProduct title="Logitech mx master" idx={0}/>
<AmazoneProduct title="Apple Pencil 2nd gen " idx={1} />
    <AmazoneProduct title="Zebronics Zeb-transform" idx={2}/>
    <AmazoneProduct title="Portronics Trod23" idx={3}/>
    </div>)
}