import { useState } from "react";
import "../styles/form.scss";
import { Link, useNavigate } from 'react-router';
import { useAuth } from "../hooks/useAuth";



const Login = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const { handleLogin, loading } = useAuth();

    const navigate = useNavigate();

    if(loading){
        return(
            <h1>Loading...</h1>
        )
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try{
            const response = await handleLogin(username,password);
            console.log(response);
            navigate("/");
        }catch(err){
            console.log(err.response?.data?.message);
        }

    }



    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>
                <form onSubmit={handleSubmit} >
                    <input
                        onInput={(e) => { setUsername(e.target.value) }}
                        type="text"
                        name='username'
                        placeholder='Enter your username'
                    />
                    <input
                        onInput={(e) => { setPassword(e.target.value) }}
                        type="password"
                        name='password'
                        placeholder='Enter your password'
                    />
                    <button
                        type='submit' >
                        Login
                    </button>
                </form>
                <p>Don't have an account <Link className='toggleAuthForm' to="/register" >Register</Link> </p>
            </div>
        </main>
    )
}

export default Login
