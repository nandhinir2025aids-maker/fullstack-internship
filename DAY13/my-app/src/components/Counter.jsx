import {useEffect} from "react";
function Counter(){
    useEffect(()=>{
        async function getApp(){
            try{
                const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
                const data = await response.json();
                console.log(data);
                return data;
            } catch (error) {
                console.error("Error in loading app data:", error);
            }
        }getApp();


        })
    
    return (
        <>
        <h1>Hello</h1>
    
        </>
    )
}

export default Counter;