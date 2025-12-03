import CurrencySwitch from "./CurrencySwitch";
import "./NavBar.css";
import { Link } from "react-router-dom";


const NavBar = ({ isDollar, setIsDollar }) => {//get from app by props the boolean and function


    return ( 
        <nav className="bar">
            <img className="navimg" src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/UHNewLogo.svg/1200px-UHNewLogo.svg.png" />
            <h3 ><Link className="toForm" to="/Form"> טופס תרומה </Link></h3>{/* moving between pages */}
            <h3 ><Link className="toList" to="/List"> רשימת תרומות </Link></h3>
            <CurrencySwitch checked={isDollar} onChange={setIsDollar} />{/*send as props boolean if its dollar or shekel and call the function setIsDollar on change from app */}
        </nav>);
}
export default NavBar;