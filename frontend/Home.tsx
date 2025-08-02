import { useNavigate } from "react-router-dom";

export default function Home(){
    var navigate = useNavigate();
    async function connectbtn(){
        //alert("connect button clicked");
        console.log("connect button clicked");
        const isConnected= await window.aptos.isConnected()
        console.log("is connected:", isConnected);
        if(!isConnected){
            await window.aptos.connect();
            navigate("/first");
        }else{
            console.log("already connected");
            var add =await window.aptos.account();
            console.log("account address:", add.address);
        }
    }
    return(
        <>
        <h1>welcome to home page</h1>
        <p>this is home page of your application</p>
        <button onClick={connectbtn}>connect</button>
        </>
    );

}