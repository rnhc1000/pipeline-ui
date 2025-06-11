import './styles.css';

import logo from '../../assets/svg/undraw_data-analysis_b7cp.svg';


export default function Header() {

    return (
        <header>
            <nav className="nav-main">
                <div className="nav-brand">
                    <img data-toggle="tooltip" data-placement="top" data-animation="" title="Home" src={logo} alt="avatar by Meta&copy;" />  
                </div>
            </nav>
        </header>
    );

}