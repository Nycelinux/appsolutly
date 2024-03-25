import SuccessImage from "../../assets/images/done.svg";


export default function Success({message}) {
    return (
        <div className="done">
            <img className="success_image" src={SuccessImage} alt="Success"/>
            <span>{message}!</span>
        </div>
    );
}
