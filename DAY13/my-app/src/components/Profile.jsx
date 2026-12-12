import { useContext } from "react";
import UserContext from "@/components/UserContext";

function Profile(){
    const [{username,age}]= useContext(UserContext);

    return(
        <>
        <h2>Hello {username}</h2>
        <h2>AGE {age}</h2>
        </>
    );
}
export default Profile;