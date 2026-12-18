import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { setEditData } from "../../../redux/adminSlices/actions";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import { Header } from "../components";
import toast, { Toaster } from "react-hot-toast";
import { vehiclesDB } from "../../../data/staticData";

function AllVehicles() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [allVehicles, setVehicles] = useState(vehiclesDB);

  const handleDelete = (vehicle_id) => {
    const idx = vehiclesDB.findIndex((v) => v._id === vehicle_id);
    if (idx !== -1) vehiclesDB[idx].isDeleted = "true";
    setVehicles([...vehiclesDB]);
    toast.success("Deleted", { duration: 800, style: { color: "white", background: "#c48080" } });
  };

  const handleEditVehicle = (vehicle_id) => {
    dispatch(setEditData({ _id: vehicle_id }));
    navigate(`/adminDashboard/editProducts?vehicle_id=${vehicle_id}`);
  };

  const rows = allVehicles.filter((v) => v.isDeleted === "false" && v.isAdminApproved);

  return (
    <>
      <Toaster />
      <div className="p-4 md:p-10">
        <Header title="All Vehicles" />

        {/* Mobile card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-4 mt-6">
          {rows.map((v) => (
            <div key={v._id} className="bg-white rounded-2xl shadow p-4 flex gap-4 items-center">
              <img src={v.image[0]} alt={v.name} className="w-20 h-16 object-contain rounded-lg bg-gray-50 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">{v.name}</p>
                <p className="text-xs text-gray-400">{v.company}</p>
                <p className="text-xs text-gray-400">{v.registeration_number}</p>
                <p className="text-sm font-bold text-green-600 mt-1">₹{v.price}/day</p>
              </div>
              <div className="flex flex-col gap-2">
                <button onClick={() => handleEditVehicle(v._id)} className="p-1.5 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-100">
                  <ModeEditOutlineIcon fontSize="small" />
                </button>
                <button onClick={() => handleDelete(v._id)} className="p-1.5 rounded-lg bg-red-50 text-red-400 hover:bg-red-100">
                  <DeleteForeverIcon fontSize="small" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden lg:block mt-6 bg-white rounded-2xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-3 text-left">Image</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Company</th>
                <th className="px-6 py-3 text-left">Reg. Number</th>
                <th className="px-6 py-3 text-left">Price</th>
                <th className="px-6 py-3 text-left">Type</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rows.map((v) => (
                <tr key={v._id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-3">
                    <img src={v.image[0]} alt={v.name} className="w-14 h-10 object-contain rounded-lg bg-gray-50" />
                  </td>
                  <td className="px-6 py-3 font-medium text-gray-800">{v.name}</td>
                  <td className="px-6 py-3 text-gray-500">{v.company}</td>
                  <td className="px-6 py-3 text-gray-500">{v.registeration_number}</td>
                  <td className="px-6 py-3 font-semibold text-green-600">₹{v.price}/day</td>
                  <td className="px-6 py-3 text-gray-500">{v.car_type}</td>
                  <td className="px-6 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleEditVehicle(v._id)} className="p-1.5 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-100">
                        <ModeEditOutlineIcon fontSize="small" />
                      </button>
                      <button onClick={() => handleDelete(v._id)} className="p-1.5 rounded-lg bg-red-50 text-red-400 hover:bg-red-100">
                        <DeleteForeverIcon fontSize="small" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default AllVehicles;
