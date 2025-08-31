import './styles.css';
// import spark from '../../assets/svg/apache_spark-ar21~bgwhite.svg';
// import kafka from '../../assets/svg/apache_kafka-icon.svg';
// import spring from '../../assets/svg/spring.svg';
// import java from '../../assets/svg/java.svg';
// import minio from '../../assets/svg/minio-1.svg';
// import docker from '../../assets/svg/docker-svgrepo-com.svg';
// import react from '../../assets/svg/react-2.svg';

export default function Header() {

    return (
        <header>
            <nav id="navbar" className="nav-main">
                {/* <div className="nav-brand">
                    <img data-toggle="tooltip" data-placement="top" data-animation="" title="Home" src={logo} alt="avatar by Meta&copy;" />
                </div> */}

                {/* <ul className="nav-list">
                    <li>
                        <img data-toggle="tooltip" data-placement="top" data-animation="" title="Spark" src={spark} alt="Spark" />
                    </li>

                    <li>
                        <img data-toggle="tooltip" data-placement="top" data-animation="" alt="Kafka" title="Kafka" src={kafka} />
                    </li>
                    <li>
                        <img data-toggle="tooltip" data-placement="top" data-animation="" alt="Spring" title="Kafka" src={spring} />
                    </li>

                    <li>
                        <img data-toggle="tooltip" data-placement="top" data-animation="" alt="Java" title="Kafka" src={java} />
                    </li>

                    <li>
                        <img data-toggle="tooltip" data-placement="top" data-animation="" alt="Minio" title="Minio" src={minio} />
                    </li>

                    <li>
                        <img data-toggle="tooltip" data-placement="top" data-animation="" alt="Docker" title="Docker" src={docker} />
                    </li>

                    <li>
                        <img data-toggle="tooltip" data-placement="top" data-animation="" alt="React" title="React" src={react} />
                    </li>

                </ul> */}
            </nav>
        </header>
    );

}