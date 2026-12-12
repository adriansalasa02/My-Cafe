import { Link } from 'react-router-dom';
import Button from '../../ui/Button';
import styles from './Home.module.css'

const Home = ()=> {
const auth=localStorage.getItem('auth');
    return(
        <main className={styles.home}>
            <h1>Welcome to My-Cafe</h1>
             {auth ? 
                <Link to="/orders">
                    <Button>Lets Order..!</Button>
                </Link>
                : 
                <Link to="/login">
                    <Button>Login</Button>
                </Link>
            }
        </main>
    )
}

export default Home;