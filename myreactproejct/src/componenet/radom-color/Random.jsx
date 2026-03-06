import { useState } from "react"


const Random =() =>{
    const[typeOFColor,setTypeOFcolor]  = useState('hex')
    const[color,setColor]   = useState("#000000")




    const randomeColorUtility = (lenght) =>{
     return Math.floor(Math.random() * lenght) 
    }


    const  handleCreateRandomHexColor = () =>{
        const hex = ["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F"];
        let hexcolor ="#"
       
    for(let i = 0; i < 6; i++){
      hexcolor += hex[randomeColorUtility(hex.length)];
      console.log(hexcolor)
    }

    setColor(hexcolor)
}



const handleCreateRandomRgbColor = () => {
    const r = randomeColorUtility(256);
    const g = randomeColorUtility(256);
    const b = randomeColorUtility(256);

    setColor(`rgb(${r}, ${g}, ${b})`);
  };


  const handleGenerateColor  =() =>{
    

    if(typeOFColor =="hex"){
        handleCreateRandomHexColor()
    }
    else{
        handleCreateRandomRgbColor()
    }
  }




    return (
   
    <div className="random" style={{ background: color, height: "100vh", padding: "20px", textAlign: "center" }}>
      <h1>{color}</h1>

      <button onClick={() => setTypeOFcolor('rgb')}>
        Create RGB color
      </button>

      <button onClick={() => setTypeOFcolor('hex')}>
        Create HEX color
      </button>

      <button onClick={typeOFColor =="hex" ? handleCreateRandomHexColor:handleCreateRandomRgbColor}>
        Generate Color
      </button>
    </div>
  )
    
}


export default Random