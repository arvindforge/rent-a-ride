import { useDispatch } from "react-redux";
import { toggleNavbarPage } from "../../../redux/adminSlices/adminDashboardSlice/DashboardSlice";
import { useSelector } from "react-redux";

const UserProfile = () => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);

  return (
    <div className="dark:text-gray-200 dark:bg-secondary-dark-bg rounded-xl w-[250px] p-5 absolute top-0 right-0 bg-no-repeat bg-blue-50 h-44">
      <div>
        <div className="flex justify-between w-full items-center gap-20">
          <p className="font-bold text-gray-400">{currentUser?.username || "User"}</p>
          <button className="text-black" onClick={() => dispatch(toggleNavbarPage('userProfile'))}>
            <div className="hover:bg-slate-200 px-3 py-1 rounded-full">x</div>
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-1">{currentUser?.email || ""}</p>
        <p className="text-2xl text-black mt-2">Hi 👋</p>
      </div>
    </div>
  );
};

export default UserProfile;
