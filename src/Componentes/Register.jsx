import React,{useState} from 'react';
import UserLogo1 from './imgs/user128.png';
import UserLogo from './imgs/user.png';
import LockLogo from './imgs/padlock.png';
import './Register.css';
import { Link } from 'react-router-dom';


const Register = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus]=useState(true)
  const [confirmpassword, setConfirmpassword] = useState("");
  const msg_password = document.getElementById('msg_password');
  const msg_confirm = document.getElementById('msg_confirm');
  const msg = document.getElementById('msg');
  const campoUsuario = document.getElementById('usuario');
  const campoSenha = document.getElementById('senha');
  const campoConfSenha = document.getElementById('conf_senha');
 

  const handleSubmit = (event) => {
    event.preventDefault();
    if(username === "" || password === "" || confirmpassword === ""){
      msg.innerHTML = 'É necessário digitar todos os campos!';
      msg.style.color = 'red';
    }
    else if(password.length < 8){
      msg_password.innerHTML = 'A senha deve conter 8 caracteres';
      msg_password.style.color = 'red';
    }else if(password !== confirmpassword){
      msg_confirm.innerHTML = 'A senha não confere, revise e tente novamente';
      msg_confirm.style.color = 'red';
    }else if(status === false){
      setStatus(true)
      campoUsuario.value = ''
      campoSenha.value = ''
      campoConfSenha.value = ''
      msg_password.innerHTML = ''
      msg_confirm.innerHTML = ''
      msg.innerHTML = ''
    }else{
      setStatus(!status)
      msg_password.innerHTML = ''
      msg_confirm.innerHTML = ''
      msg.style.color = 'green';
      msg.innerHTML = username + ', cadastrado com sucesso!';
    }
  }
  
   return (
    <div className="app">
      <form className="Login" onSubmit={handleSubmit}>
        <img src={UserLogo1} className='Logo'/>
        <h1>Crie sua conta</h1>
        <div className='field'>
          <img src={UserLogo} className='icon'/>
          <input type="text" placeholder='Crie um nome de Usuário' onChange={(e) => setUsername(e.target.value)} id='usuario'/>
        </div>
        <hr/>
        <div className='field'>
          <img src={LockLogo} className='icon'/><input type="password" placeholder='Crie uma Senha' onChange={(e) => setPassword(e.target.value)} id='senha'/>
        </div>
        <hr/>
        <div>
          <a id='msg_password'></a>
        </div>
        <div className='field'>
          <img src={LockLogo} className='icon'/><input type="password" placeholder='Confirme sua Senha' onChange={(e) => setConfirmpassword(e.target.value)} id='conf_senha'/>
        </div>
        <hr/>
        <div>
          <a id='msg_confirm'></a>
        </div>
        <button type='submit'>{status? 'Cadastrar':'Cadastrar Novo Usuário'}</button>
         <div className='options'>
          <Link to={"/Login"}><p>Já é cadastrado?, Clique aqui.</p></Link>
        </div>
        <div>
          <a id="msg"></a>
        </div>
      </form>
    </div>
  ); 
}

export default Register;

