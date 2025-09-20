import React,{useState} from 'react';
import UserLogo1 from './imgs/user128.png';
import UserLogo from './imgs/user.png';
import LockLogo from './imgs/padlock.png';
import './Login.css'
import { Link } from 'react-router-dom';


const Login =() =>{

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status,setStatus] = useState(true);
  const msg = document.getElementById('notify');
  const campo_usuario = document.getElementById('usuario');
  const campo_senha = document.getElementById('senha');

  const handleSubmit = (event) => {
    event.preventDefault();
    if(username === "" || password === ""){
      msg.innerHTML = 'Erro é necessário digitar todos os campos!';
      msg.style.color = 'red';
    }else if (status == false){
      setStatus(true)
      campo_usuario.value = ''
      campo_senha.value = ''
      msg.innerHTML = ''
    }else{
      msg.style.color = 'green';
      msg.innerHTML = username + ', Logado';
      setStatus(!status)
    }

  }
  
   return (
    <div className="app">
      <form className="Login" onSubmit={handleSubmit}>
        <img src={UserLogo1} className='Logo'/>
        <h1>Acesse sua Conta</h1>
        <div className='field'>
          <img src={UserLogo} className='icon'/>
          <input type="text" placeholder='Usuário' onChange={(e) => setUsername(e.target.value)} id='usuario'/>
        </div>
        <hr/>
        <div className='field'>
          <img src={LockLogo} className='icon'/><input type="password" placeholder='Senha' onChange={(e) => setPassword(e.target.value)} id='senha'/>
        </div>
        <hr/>
        <button type='submit'>{status? 'Acessar' : 'Logado/Deslogar'}</button>
         <div className='options'>
          <a href="#"><p>Esqueceu sua senha?</p></a>
          <Link to={"/"}><p>Registrar-se</p></Link>
        </div>
        <div>
          <a id='notify'></a>
        </div>
      </form>
    </div>
  ); 
}

export default Login;

