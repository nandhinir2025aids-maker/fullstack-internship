import { useEffect, useState } from "react";

function Basic() {
    const [data, setData] = useState(null);

    useEffect(() => {
        async function getApp() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/posts");
                const data = await response.json();
                console.log(data);
                setData(data);
            } catch (error) {
                console.error("Failed to load", error);
            }
        }

        getApp();
    }, [data]);

    return (
    <>
    <h1>Heyyy</h1>
    <p>
        {data && <p>
            {data.title}
            {data.id}
        </p>}
        </p>
        </>
    )
}
export default Basic;