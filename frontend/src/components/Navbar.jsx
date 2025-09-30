import { Link, useLocation } from "react-router-dom"
import "./Navbar.css"
export default function Navbar()
{  
    const location=useLocation()
    return(
    <div className="navbar">
        <div className="logo">
            <h3>NoteVault</h3>
        </div>
        <div className="new">
            <ul>
              <Link to="/" 
                className={location.pathname === "/" ? "active" : ""}> <li> Home</li></Link>
               <Link to="/create"
            className={location.pathname === "/create" ? "active" : ""}
          >  <li>Create Note</li></Link>
            </ul>
        </div>
    </div>
)
}