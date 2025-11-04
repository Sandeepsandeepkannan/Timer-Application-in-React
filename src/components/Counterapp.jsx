import React from "react";
import { useState ,useEffect} from "react";

function Countapp(){

    return <div  style={{backgroundColor:"#1B3C53",height:"700px",width:"100%" ,display:"flex",
            justifyContent:"center", alignItems:"center"}}>
        
        <Boxcomponent/>
    </div>
}

function Boxcomponent(){
     
    const [count,setcount]=useState(0)
    const [isrunning,setisrunning]=useState(true)

    const hours = Math.floor(count / 3600);
    const minutes = Math.floor(count / 60);
    const seconds = count % 60;

    const formattedTime = `${String(hours).padStart(2, "0")} : ${String(
             minutes
             ).padStart(2, "0")} : ${String(seconds).padStart(2, "0")}`;

    
     useEffect(() => {

        let timer
        if (isrunning) {
            timer = setInterval(() => {
            setcount((prevCount) => prevCount + 1);
                                    }, 1000);
                        } 

        return () => clearInterval(timer);

                    }, [isrunning]);
                        

    function Pause(){
           setisrunning(false)
    }
     function Resume(){
           setisrunning(true)
    }
    
    function Reset(){
        setcount(0)
    }


                        
    return <div style={{backgroundColor:"#456882",height:"350px",width:"400px"}}>
               
              <div style={{fontSize:"50px",display:"flex",justifyContent:"center",alignItems:"center" ,height:"200px",backgroundColor:"white"}}>
                
                   {formattedTime}
                
              </div> 

             <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap: "15px",paddingTop:"30px"}}>
                  <button  style={{backgroundColor:"#D2C1B6",height:"40px",width:"120px",fontSize:"17px",fontWeight:"bold"}} onClick={Pause}> Pause </button>    
                  <button  style={{backgroundColor:"#D2C1B6",height:"40px",width:"120px",fontSize:"17px",fontWeight:"bold"}} onClick={Resume}> Resume</button> 
             </div> 
             <button style={{backgroundColor:"#D2C1B6",marginTop:"10px",marginLeft:"130px",height:"40px",width:"120px",fontSize:"17px",fontWeight:"bold"}}
                   onClick={Reset} >Reset</button>

      </div>
}



export default Countapp