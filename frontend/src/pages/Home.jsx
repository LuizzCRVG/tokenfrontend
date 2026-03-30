import {useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css"
import "../styles/global.css"
const API = import.meta.env.VITE_API_URL;

export default function Home() {
    console.log(API);
    const [login, setLogin] = useState("");
    const [senha, setSenha] = useState("");

    const navigate = useNavigate();

    const entrar = async() => {
        try {
            const response = await axios.post(`${API}/login`, { login, senha });

            localStorage.setItem("token", response.data.token);
            
            alert("Login realizado!")

            navigate("/adm");
        } catch {
            alert("Login ou senha inválidos!")
        }
    };
    return(
        <div style={{padding: 20}}>
            <h1>Colégio SENAI</h1>

            <p>Faça login para acessar a área administrativa</p>
        <input
        placeholder="Login"
        onChange={e => setLogin(e.target.value)}
        />
        <br />

        <input
        placeholder="Senha"
        type="password"
        onChange={e => setSenha(e.target.value)}
        />
        <br />
        <button onClick={entrar}>Entrar</button>
        </div>

    );
    
}
