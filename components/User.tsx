import { Session } from "next-auth";
import SignOut from "./SignOut";

interface Props {
    session: Session;
}
export default function User({ session }: Props) {
return (
    <>
        <h2>Welcome, {session.user?.name} 😊</h2>
        <p>Email: {session.user?.email}</p>
        <p>GitHub username: {session.user?.name}</p>
        <SignOut />
    </>
);
}