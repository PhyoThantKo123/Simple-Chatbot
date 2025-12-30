import { useEffect, useRef, useState } from "react"

export function ChatBox({ onAdd }) {

    const [getText, setText] = useState("");

    function submit(e) {
        e.preventDefault();
        if(getText.trim()) {
            onAdd(getText);
            setText("");
        }
    }

    const [isPositionTop, setIsPositionTop] = useState(true);

    const positionLink = useRef(null);

    useEffect(() => {
        const text = isPositionTop ? "move to bottom" : "move to top";
        positionLink.current.textContent = text;
    },[isPositionTop]);
    
    function changePosition(e) {
        e.preventDefault();
        setIsPositionTop(prev => !prev)
    }

    return (
        <div className={`position-fixed w-100 bg-white left-0 py-3 ${isPositionTop ? "top-0" : "bottom-0"} `}>
            <div className="container w-100">
                <div className="row">
                <div className="col-12 col-md-6 mx-auto">
                    <form onSubmit={submit} className="d-flex align-items-center gap-4 mb-2">
                        <input 
                            type="text" 
                            name="text" 
                            id="text"  
                            className="form-control" 
                            placeholder="Enter Your Message Here!"
                            value={getText}
                            onChange={(e) => setText(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary">Send</button>
                    </form>

                    <div className="text-center">
                        <a href="#" ref={positionLink} onClick={changePosition}>{ isPositionTop ? "move to button" : "move to top"}</a>
                    </div>
                </div>
            </div>
            </div>
        </div>
    )
}
