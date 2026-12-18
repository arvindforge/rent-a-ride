import { GrStatusGood } from "react-icons/gr";
import { MdOutlinePending } from "react-icons/md";
import { IoIosCloseCircle } from "react-icons/io";
import { useDispatch } from "react-redux";
import { Button } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import Box from "@mui/material/Box";
import { useState } from "react";
import { vehiclesDB } from "../../../data/staticData";

const VenderVehicleRequests = () => {
  const [vehicles, setVehicles] = useState([...vehiclesDB]);
  const dispatch = useDispatch();

  const handleApproveRequest = (id) => {
    const idx = vehiclesDB.findIndex((v) => v._id === id);
    if (idx !== -1) vehiclesDB[idx].isAdminApproved = true;
    setVehicles([...vehiclesDB]);
  };

  const handleReject = (id) => {
    const idx = vehiclesDB.findIndex((v) => v._id === id);
    if (idx !== -1) vehiclesDB[idx].isDeleted = "true";
    setVehicles([...vehiclesDB]);
  };

  const columns = [
    {
      field: "image",
      headerName: "Image",
      width: 100,
      renderCell: (params) => (
        <img
          src={params.value}
          style={{ width: "50px", height: "40px", borderRadius: "5px", objectFit: "cover" }}
          alt="vehicle"
        />
      ),
    },
    { field: "registeration_number", headerName: "Register Number", width: 150 },
    { field: "company", headerName: "Company", width: 150 },
    { field: "name", headerName: "Name", width: 150 },
    {
      field: "status",
      headerName: "Status",
      width: 130,
      renderCell: (params) =>
        params.value ? (
          <div className="text-yellow-500 bg-yellow-100 p-2 rounded-lg flex items-center gap-1">
            <span className="text-[8px]">Pending</span>
            <MdOutlinePending />
          </div>
        ) : (
          <div className="text-green-500 bg-green-100 p-2 rounded-lg flex items-center gap-1">
            <span className="text-[8px]">Approved</span>
            <GrStatusGood />
          </div>
        ),
    },
    {
      field: "Approve",
      headerName: "Approve",
      width: 100,
      renderCell: (params) => (
        <Button onClick={() => handleApproveRequest(params.row.id)}>
          <GrStatusGood style={{ fontSize: 24, color: "green" }} />
        </Button>
      ),
    },
    {
      field: "reject",
      headerName: "Reject",
      width: 100,
      renderCell: (params) => (
        <Button onClick={() => handleReject(params.row.id)}>
          <IoIosCloseCircle style={{ fontSize: 28, color: "red" }} />
        </Button>
      ),
    },
  ];

  const rows = vehicles
    .filter((v) => v.isDeleted === "false")
    .map((v) => ({
      id: v._id,
      image: v.image[0],
      registeration_number: v.registeration_number,
      company: v.company,
      name: v.name,
      status: !v.isAdminApproved,
    }));

  return (
    <div className="max-w-[1000px] p-10 bg-slate-100 rounded-md">
      {rows.length === 0 ? (
        <p className="text-gray-500">No requests yet</p>
      ) : (
        <Box sx={{ height: "100%", width: "100%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
            pageSizeOptions={[5]}
            disableRowSelectionOnClick
            sx={{
              ".MuiDataGrid-columnSeparator": { display: "none" },
              "&.MuiDataGrid-root": { border: "none" },
            }}
          />
        </Box>
      )}
    </div>
  );
};

export default VenderVehicleRequests;
