import { useAuth0 } from "@auth0/auth0-react";

function Login() {
  const { loginWithRedirect} = useAuth0();
  return (
    <div className="bg-gray-200 w-[400px] p-4 m-auto mt-30 flex gap-4 flex-col items-center justify-center">
      <form className="space-y-4">
        <div>
          <label htmlFor="email">
            Email: <br />
            <input
              className="border-2 rounded-2xl mt-2  outline-none p-2 text-center "
              type="text"
              placeholder="Enter email"
            />
          </label>
        </div>
        <br />
        <div>
          <label htmlFor="password">
            Password: <br />
            <input
              className="border-2 rounded-2xl mt-2  outline-none p-2  text-center"
              type="password"
              placeholder="Enter password"
            />
          </label>
        </div>
        <br />
        <button className="border p-2 w-50 text-white  bg-green-700">
          Login
        </button>
      </form>
      <p>Or</p>
      <button
        onClick={() => {
          loginWithRedirect();
        }}
        className="border p-2 text-red-500 w-50"
      >
        Login with Google{" "}
      </button>
    </div>
  );
}

export default Login;
