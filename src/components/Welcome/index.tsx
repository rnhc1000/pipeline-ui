import './styles.css';
import homeLogo from '../../assets/svg/undraw_data-analysis_b7cp.svg';
import { Link } from 'react-router-dom';


export default function Welcome() {

    return (
        <section>
            <div className="container-home fadeIn fourth">

                <img className="home-img" src={homeLogo} alt="WebLog Pipeline" />

                <div>
                    <Link to="/pages">
                        <h2 className="underlineHover">Start Pipelining!</h2>
                    </Link>
                </div>
            </div>
        </section>

    );
}