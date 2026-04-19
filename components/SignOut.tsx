
import {signOut} from "@/auth";

export default function SignOut() {
    return (
        <form
            action={async () => {
                "use server";
                await signOut();
            }}
        >
        <button className= "signout-btn" type="submit">Sign Out</button>
    </form>
    );
}