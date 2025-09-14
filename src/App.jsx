import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Model/HomePage"
import Cart from "./Model/CartPage"
import Order from "./Model/OrderPage"
import Search from "./Model/SearchPage"
import LogIn from "./Model/SignUpAndLogIn"
import Test from "./Model/Test"

function App() {
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/page/login" element={<LogIn/>}/>
        <Route path="/page/search" element={<Search/>}/>
        <Route path="/page/order" element={<Order/>}/>
        <Route path="/page/cart" element={<Cart/>}/>
      </Routes>
    </Router>
  );
}

export default App;