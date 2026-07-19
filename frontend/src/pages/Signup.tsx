import AuthLayout from "../components/AuthLayout/AuthLayout";
import { useState } from 'react';

function Signup () {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event?.preventDefault();
    }

    return (
        <>
            <AuthLayout title="Create account" description="Start using EMS">
                <form className="auth-form" onSubmit={handleSubmit}>
                    <input>
                    
                    </input>
                </form>
            </AuthLayout>
        </>
    )
}

export default Signup;