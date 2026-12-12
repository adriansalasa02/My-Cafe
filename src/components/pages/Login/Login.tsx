import { useNavigate } from 'react-router-dom';
import { login } from '../../../services/auth.service';
import { setLocalStorage } from '../../../utils/storage';
import Button from '../../ui/Button';
import Input from '../../ui/Input';
import styles from './Login.module.css'
import type { SubmitEvent } from 'react';

const Login=()=>{
    const navigate=useNavigate();
    const handleLogin=async (event:SubmitEvent)=>{
        event.preventDefault();
        const form=event.target as HTMLFormElement
        const payload={
            email:form.email.value,
            password:form.password.value
        }

        const result=await login(payload);
        setLocalStorage('auth',result.token);
        return navigate('/orders');        
    }
    return(
        <main className={styles.login}>
            <div className={styles.card}>
                <h1 className={styles.title}>Login</h1>
                <form className={styles.form} onSubmit={handleLogin}>
                    <Input label='Email' name='email' id='email' type='email' placeholder='Insert Your Email' required></Input>
                    <Input label='Password' name='password' id='password' type='password' placeholder='Insert Your Password' required></Input>
                    <Button type="submit">Login</Button>
                </form>
            </div>
        </main>


    )
}

export default Login;