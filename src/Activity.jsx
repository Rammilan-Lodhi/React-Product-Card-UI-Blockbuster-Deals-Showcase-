export default function Activity({textcolor,username}){
    return (
    <div className="Activity" style={{color:textcolor}}>
     <h1>Hello {username}</h1>
</div>)
}