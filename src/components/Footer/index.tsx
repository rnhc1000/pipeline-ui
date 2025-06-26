import { Link } from 'react-router-dom';
import './styles.css';
import CountUp from 'react-countup';
// import logo from '../../assets/svg/signRferreiraBlack.png';

export default function Footer() {

    return (

        <footer>

            <div className="footer-container">
                <Link to="https://www.ferreiras.dev.br" target="_blank">
                    <p className="sizeSmiley"><CountUp separator="" delay={0} start={1957} end={2025}  /> Visit my portfolio @ 
                    https://www.ferreiras.dev.br </p>
                  
                </Link>
                {/* <Visitors /> */}
            </div>

        </footer>
    )
}