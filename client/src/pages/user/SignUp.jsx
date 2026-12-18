import { useState } from "react";
import styles from "../../index";
import { Link, useNavigate } from "react-router-dom";
import OAuth from "../../components/OAuth";
import { usersDB } from "../../data/staticData";
import { useDispatch } from "react-redux";
import { signInSuccess } from "../../redux/user/userSlice";

function SignUp() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (username.trim().length < 3) {
      setError("Username minimum 3 characters hona chahiye");
      return;
    }
    if (password.length < 4) {
      setError("Password minimum 4 characters hona chahiye");
      return;
    }

    setLoading(true);

    const exists = usersDB.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      setError("Email already registered. Please sign in.");
      setLoading(false);
      return;
    }

    const newUser = {
      _id: `user_${Date.now()}`,
      username: username.trim(),
      email: email.trim(),
      password: password,
      phoneNumber: "",
      adress: "",
      profilePicture: `https://ui-avatars.com/api/?name=${encodeURIComponent(username.trim())}&background=22c55e&color=fff`,
      isAdmin: false,
      isUser: true,
      isVendor: false,
    };

    usersDB.push(newUser);

    // directly login karo — signin page pe mat bhejo
    localStorage.setItem("accessToken", `static_token_${newUser._id}`);
    localStorage.setItem("refreshToken", `static_refresh_${newUser._id}`);
    dispatch(signInSuccess(newUser));

    setLoading(false);
    navigate("/");
  };

  return (
    <div className="pb-10 max-w-lg mx-auto mt-16 rounded-lg overflow-hidden shadow-2xl">
      <div className="green px-6 py-2 rounded-t-lg flex justify-between items-center">
        <h1 className={`${styles.heading2} text-[28px]`}>Sign Up</h1>
        <Link to="/">
          <div className="px-3 font-bold hover:bg-green-300 rounded-md shadow-inner">x</div>
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-10 px-5">
        <div>
          <input
            type="text"
            className="text-black bg-slate-100 p-3 rounded-md w-full"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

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
          className={`${styles.button} disabled:bg-slate-500 text-black disabled:text-white`}
          disabled={loading}
        >
          {loading ? "Loading..." : "Register"}
        </button>

        <div className="flex justify-between">
          <p className="text-[10px]">
            Have an account?{" "}
            <span className="text-blue-600">
              <Link to="/signin">Sign in</Link>
            </span>
          </p>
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

export default SignUp;
