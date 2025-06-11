import './styles.css';
import db from '../../assets/svg/database.svg';

import logo from '../../assets/svg/undraw_data-analysis_b7cp.svg';
import homeLogo from '../../assets/svg/house-check.svg';
import history from '../../assets/svg/apache_kafka-icon.svg';

import { Link } from 'react-router-dom';

export default function HeaderPipe() {

    return (
        <header>
            <nav id="navbar" className="nav-main">
                <div className="nav-brand">
                    <img data-toggle="tooltip" data-placement="top" data-animation="" title="Home" src={logo} alt="avatar by Meta&copy;" />  
                </div>

                <ul className="nav-list">
                    <li>
                        <Link to='/'><img data-toggle="tooltip" data-placement="top" data-animation="" title="Home" src={homeLogo} alt="Logo" /></Link>
                    </li>

                    <li>
                        <Link to='http://192.168.0.18:3000'><img data-toggle="tooltip" data-placement="top" data-animation="" alt="Kafka" title="Kafka" src={history} /></Link>
                    </li>

                    <li>
                        <Link to='http://192.168.0.18:9757/h2-console'><img data-toggle="tooltip" data-placement="top" data-animation="" alt="db-H2" title="db-H2" src={db} /></Link>
                    </li>

                </ul>

            </nav>
        </header>
    );

}


