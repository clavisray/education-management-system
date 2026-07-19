import AuthLayout from "../components/AuthLayout/AuthLayout";
import { useState } from 'react';
import AuthInput from "../components/AuthLayout/AuthInput";
import logo from '../assets/logo.svg';
import { Link } from 'react-router-dom'

function Signin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({
        email: "",
        password: "",
    })

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event?.preventDefault();
    }

    return (
        <>
            <AuthLayout logo={<img src={logo} alt = "EMS logo" className="auth-logo" />} title="Witaj z powrotem" description="Wprowadź swoje dane logowania">
                <form className="auth-form" onSubmit={handleSubmit}>
                    <AuthInput 
                    label="E-mail" 
                    type="email" 
                    value={email} 
                    placeholder="Wprowadź adres e-mail" 
                    hasError={errors.email} 
                    onChange={setEmail}
                    />

                    <AuthInput 
                    label="Hasło" 
                    type="password" 
                    value={password} 
                    placeholder="Wprowadź swoje hasło" 
                    hasError={errors.password} 
                    onChange={setPassword}
                    />
                    
                    <div className="auth-form-options">
                        <Link to="/forgot-password" className="auth-forgot-password">Nie pamiętasz hasła?</Link>
                    </div>

                    <button className="auth-submit" type="submit">Zaloguj się</button>

                    <p>Nie masz jeszcze konta?</p>
                    <Link to="/signup">Zarejestruj się</Link>

                </form>
            </AuthLayout>
        </>
    )
}

export default Signin;