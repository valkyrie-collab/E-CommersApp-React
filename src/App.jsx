import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Model/HomePage"
import Cart from "./Model/CartPage"
import Order from "./Model/OrderPage"
import Product from "./Model/ProductPage"
import Search from "./Model/SearchPage"
import LogIn from "./Model/SignUpAndLogIn"

function App() {
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
      </Routes>
    </Router>
  );
}

export default App;