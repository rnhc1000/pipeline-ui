import './styles.css';
import db from '../../assets/svg/minio-1.svg';
// import homeLogo from '../../assets/svg/house-check.svg';
import history from '../../assets/svg/apache_kafka-icon.svg';
import spark from '../../assets/svg/apache_spark-ar21~bgwhite.svg';
import portainer from '../../assets/svg/docker-svgrepo-com.svg';
import livy from '../../assets/svg/logo.png';
import k8s from '../../assets/svg/kubernetes.svg';
import spring from '../../assets/svg/spring.svg';
import java from '../../assets/svg/java.svg';

import { Link } from 'react-router-dom';

export default function HeaderPipe() {

    return (
        <header>
            <nav id="navbar" className="nav-master">


                <ul className="nav-list">


                    {/* <li className="home">
                        <Link to='/'><img data-toggle="tooltip" data-placement="top" data-animation="" title="Home" src={homeLogo} alt="Logo" /></Link>
                    </li> */}

                    <li>
                        <Link to='/'><img data-toggle="tooltip" data-placement="top" data-animation="" alt="Java" title="Kafka" src={java} /></Link>
                    </li>

                    <li>
                        <Link to='http://192.168.0.9:9757/swagger-ui/index.html' target="_blank"><img data-toggle="tooltip" data-placement="top" data-animation="" alt="Spring" title="Spring" src={spring} /></Link>
                    </li>

                    <li>
                        <Link to='http://192.168.0.9:8001/api/v1/namespaces/kubernetes-dashboard/services/http:kubernetes-dashboard:/proxy/' target="_blank">
                            <img data-toggle="tooltip" data-placement="top" data-animation="" alt="K8s" title="K8s" src={k8s} />
                        </Link>
                    </li>

                    <li>
                        <Link to='http://192.168.0.9:3000' target="_blank"><img data-toggle="tooltip" data-placement="top" data-animation="" alt="Kafka" title="Kafka" src={history} /></Link>
                    </li>

                    <li>
                        <Link to='http://192.168.0.9:9000' target="_blank"><img data-toggle="tooltip" data-placement="top" data-animation="" alt="minio" title="Minio" src={db} /></Link>
                    </li>

                    <li>
                        <Link to='http://192.168.0.9:18080' target="_blank"><img data-toggle="tooltip" data-placement="top" data-animation="" alt="spark" title="Spark-History" src={spark} /></Link>
                    </li>

                    <li>
                        <Link to='http://192.168.0.9:57757' target="_blank"><img data-toggle="tooltip" data-placement="top" data-animation="" alt="portainer" title="Portainer" src={portainer} /></Link>
                    </li>

                    <li>
                        <Link to='http://192.168.0.9:8998' target="_blank"><img className="livy" data-toggle="tooltip" data-placement="top" data-animation="" alt="portainer" title="Livy" src={livy} /></Link>
                    </li>

                </ul>

            </nav>
        </header>
    );

}


