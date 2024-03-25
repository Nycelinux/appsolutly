import ErrorImage from "../../assets/images/error_round.svg";

export default function Error({message}) {
    return (
        <div className="error">
            <img className="error_image" src={ErrorImage} alt="an error has been occured"/>
            <span>{message}!</span>
        </div>
    );
}
