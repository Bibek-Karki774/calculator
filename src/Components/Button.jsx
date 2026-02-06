function Button({btnClicked}){
    const buttons = [
  "AC", "+/-", "%", "/",
  "7", "8", "9", "*",
  "4", "5", "6", "-",
  "1", "2", "3", "+",
  "0", ".", "="
];

    return(
       
        <div className="row">
        {buttons.map((buttonName) =>(

        <button value={buttonName} onClick={btnClicked}>{buttonName}</button>
        ))}

        </div>
      
    )
}
export default Button;