import { auth } from "@/auth";
import User from "@/components/User";
import SignIn from "@/components/SignIn";

export default async function Home() {
  const session = await auth();

  return (
      <>
      <h1>GitHub OAuth</h1>
        <div className="wrapper">
            <div className="auth-card">
                {session ? (
                    <User session={session} />
                ) : (
                    <>
                        <h2><strong>Authentication Check</strong></h2>
                        <p>Sign in with your Github account</p>
                        <SignIn />
                    </>
                )}
            </div>
        </div>
      </>
    );
}