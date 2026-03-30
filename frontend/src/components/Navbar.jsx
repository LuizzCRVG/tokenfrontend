import {Link} from 'react-router-dom'
import "../styles/navbar.css"

export default function Navbar() {
    return(
        <nav className='navbar'>
            <Link to="/" style={{color: "#fff"}}>HOME</Link>
            <Link to="/adm" style={{color: "#fff"}}>ADM</Link>
            <Link to="/contatos" style={{color: "#fff"}}>CONTATOS</Link>
        </nav>
    );
}