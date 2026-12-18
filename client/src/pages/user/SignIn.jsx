import styles from "../../index";
import { Link, useNavigate } from "react-router-dom";
import { signInSuccess } from "../../redux/user/userSlice";
import { useDispatch } from "react-redux";
import OAuth from "../../components/OAuth";
import { useState } from "react";
import { usersDB } from "../../data/staticData";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const user = usersDB.find(
      (u) => u.email.trim() === email.trim() && u.password === password
    );

    if (!user) {
      setError("Invalid email or password");
      setLoading(false);
      return;
    }

    localStorage.setItem("accessToken", `static_token_${user._id}`);
    localStorage.setItem("refreshToken", `static_refresh_${user._id}`);
    dispatch(signInSuccess(user));
    setLoading(false);

    if (user.isAdmin) navigate("/adminDashboard");
    else if (user.isVendor) navigate("/vendorDashboard");
    else navigate("/");
  };

  return (
    <div className="max-w-[340px] pb-10 md:max-w-md min-h-[500px] mx-auto mt-[70px] md:mt-[80px] rounded-lg overflow-hidden shadow-2xl">
      <div className="green px-6 py-2 rounded-t-lg flex justify-between items-center">
        <h1 className={`${styles.heading2} text-normal`}>Sign In</h1>
        <Link to="/">
          <div className="px-3 font-bold hover:bg-green-300 rounded-md shadow-inner">x</div>
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-10 px-5">
        <div>
          <input
            type="email"
            className="text-black bg-slate-100 p-3 rounded-md w-full"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <input
            type="password"
            className="text-black bg-slate-100 p-3 rounded-md w-full"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p className="text-red-500 text-[12px] text-center">{error}</p>}

        <button
          type="submit"
          className={`${styles.button} disabled:bg-slate-400 text-black disabled:text-white`}
          disabled={loading}
        >
          {loading ? "Loading..." : "Login"}
        </button>

        <div className="flex justify-between">
          <p className="text-[10px] border-r border-black">
            No account?{" "}
            <span className="text-blue-600 pr-2">
              <Link to="/signup">Sign Up</Link>
            </span>
          </p>
          <p className="text-[10px] pl-2 text-blue-600">forgot password</p>
        </div>
      </form>

      <div>
        <h3 className="text-center text-slate-700 pt-3 pb-3 text-[10px]">OR</h3>
        <div className="flex justify-center items-center gap-3 pb-6">
          <span className="bg-green-300 w-20 h-[.1px]"></span>
          <span className="text-[10px] sm:text-[12px] text-slate-500">Continue with social login</span>
          <span className="bg-green-300 w-20 h-[.1px]"></span>
        </div>
        <OAuth />
      </div>
    </div>
  );
}

export default SignIn;
