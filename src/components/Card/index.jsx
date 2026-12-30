import { Link } from "react-router-dom";
const Card = ({ link }) => {

    return (
        <Link to={link.name} className="card-home">
            <div className="card-home-background" style={{ backgroundImage: `url("${link.backgroundImage}")` }}></div>
            <div className="card-home-content">
                <p>{link.subTitle}</p>
                <h3>{link.title}</h3>
            </div>
        </Link>
    )
}

export default Card;