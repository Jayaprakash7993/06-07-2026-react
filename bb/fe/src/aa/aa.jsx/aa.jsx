import React from "react";
function Details(){
    let det={
        name:"Jay",
        age:30,
        city:"hyd"
    }
    console.log(det)
    return(
        <div>
            {det.age}
        </div>
    )
}
export default Details