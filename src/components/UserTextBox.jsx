import profile from "../assets/images/profile.png";
import robot from "../assets/images/robot.png";

export function UserTextBox({message,sender}) {
    
    const isRobot = sender == "robot";

    return (
        <div className={`d-flex align-items-start gap-2 ${ isRobot ? 'justify-content-start' : 'justify-content-end'}`}>
            <p className={`rounded-2 mt-1 px-3 py-1 ${isRobot ? "bg-warning order-2" : "f4 order-1"}`} style={{maxWidth:"80%"}}>{message}</p>
            <div className={`d-flex justify-content-center align-items-center overflow-hidden rounded-circle ${isRobot ? 'bg-warning order-1' : 'f4 order-2'}`} style={{width:"40px", height:"40px"}}>
                <img  style={{width:"100%", height:"100%"}} src={isRobot ? robot : profile} alt="profile"/>
            </div>
        </div>
    )
}
