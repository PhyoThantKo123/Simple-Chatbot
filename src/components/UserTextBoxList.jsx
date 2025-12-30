import { UserTextBox } from "./UserTextBox";

export function UserTextBoxList({ getChatboxs }) {
    return (
        <div className="container">
            <div className="row">
                <div
                    className="col-12 col-md-6 mx-auto"
                    style={{ padding: "50px 0px 100px" }}
                >
                    <div className="mt-5">
                        {getChatboxs.map((chat) => (
                            <UserTextBox
                                key={chat.id}
                                message={chat.msg}
                                sender={chat.sender}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
