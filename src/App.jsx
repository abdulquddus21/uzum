import Button from './components/button/button'
import './App.css'
const changeRed = () => {
  document.querySelector("body").style.backgroundColor = "red";
};

const changeGreen = () => {
  document.querySelector("body").style.backgroundColor = "green";
};

const changeBlue = () => {
  document.querySelector("body").style.backgroundColor = "blue";
};

const changeBlack = () => {
  document.querySelector("body").style.backgroundColor = "black";
};

const changeRandom = () => {
  let son1 = Math.round(Math.random() * 256);
  let son2 = Math.round(Math.random() * 256);
  let son3 = Math.round(Math.random() * 256);
  let realRang = `rgba(${son1}, ${son2}, ${son3})`;
  document.querySelector("body").style.backgroundColor = realRang;
};
function App() {


  const randomIsm = () => {
    let names = [
      "Ali",
      "Vali",
      "Zahra",
      "Laylo",
      "Sarvinoz",
      "Mirzo",
      "Olim",
      "Dilorom",
      "Shahzod",
      "Gulbahor",
      "Akmal",
      "Muborak",
      "Javlon",
      "Malika",
      "Bakhrom",
      "Asal",
      "Doston",
      "Feruza",
      "Yulduz",
      "Sardor",
    ];

    let randomSon = Math.round(Math.random() * 20);
    let text = names[randomSon];
    document.querySelector("h1").textContent = text;
  };
  
  return (
    <>
      <div className="btn-parent">
        <Button text={"Red"} myFunction={changeRed} />
        <Button text={"Green"} myFunction={changeGreen} />
        <Button text={"Blue"} myFunction={changeBlue} />
        <Button text={"Black"} myFunction={changeBlack} />
        <Button text={"randomColor"} myFunction={changeRandom} />
        <Button text={"randomName"} myFunction={randomIsm} />
      </div>
      <h1></h1>
    </>
  );
  
}

export default App
