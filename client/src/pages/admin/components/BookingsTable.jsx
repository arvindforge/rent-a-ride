import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import Box from "@mui/material/Box";
import { bookingsDB } from "../../../data/staticData";

const BookingsTable = () => {
  const [bookings, setBookings] = useState([...bookingsDB]);

  const handleStatusChange = (e, params) => {
    const newStatus = e.target.value;
    const idx = bookingsDB.findIndex((b) => b._id === params.id);
    if (idx !== -1) {
      bookingsDB[idx].status = newStatus;
      setBookings([...bookingsDB]);
    }
  };

  const columns = [
    {
      field: "image",
      headerName: "Image",
      width: 100,
      renderCell: (params) => (
        <img
          src={params.value}
          style={{ width: "60px", height: "60px", borderRadius: "5px", objectFit: "contain" }}
          alt="vehicle"
        />
      ),
    },
    { field: "Pickup_Location", headerName: "Pickup Location", width: 150 },
    { field: "Pickup_Date", headerName: "Pickup Date", width: 130 },
    { field: "Dropoff_Location", headerName: "Dropoff Location", width: 150 },
    { field: "Dropoff_Date", headerName: "Dropoff Date", width: 130 },
    {
      field: "Vehicle_Status",
      headerName: "Status",
      width: 130,
      renderCell: (params) => (
        <div className="bg-green-200 px-2 py-1 rounded-md text-xs">{params.value}</div>
      ),
    },
    {
      field: "Change_Status",
      headerName: "Change Status",
      width: 150,
      renderCell: (params) => (
        <select
          className="px-2 py-1 text-xs border rounded"
          defaultValue={params.row.Vehicle_Status}
          onChange={(e) => handleStatusChange(e, params)}
        >
          {["notBooked", "booked", "onTrip", "notPicked", "canceled", "overDue", "tripCompleted"].map(
            (s) => <option key={s} value={s}>{s}</option>
          )}
        </select>
      ),
    },
  ];

  const rows = bookings.map((cur) => ({
    id: cur._id,
    image: cur.vehicleImage || (cur.vehicleDetails?.image?.[0]) || "",
    Pickup_Location: cur.pickUpLocation,
    Pickup_Date: cur.pickupDate ? new Date(cur.pickupDate).toLocaleDateString() : "",
    Dropoff_Location: cur.dropOffLocation,
    Dropoff_Date: cur.dropOffDate ? new Date(cur.dropOffDate).toLocaleDateString() : "",
    Vehicle_Status: cur.status,
  }));

  return (
    <div className="max-w-[1000px] p-10 border border-slate-100 rounded-lg drop-shadow-md">
      {bookings.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl font-semibold">No bookings yet</p>
          <p className="text-sm mt-2">Bookings will appear here once users place orders.</p>
        </div>
      ) : (
        <Box sx={{ height: "100%", width: "100%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel: { pageSize: 8 } } }}
            pageSizeOptions={[5]}
            disableRowSelectionOnClick
            sx={{
              ".MuiDataGrid-columnSeparator": { display: "none" },
              "&.MuiDataGrid-root": { border: ".1px solid #ebdddd", padding: "1px" },
            }}
          />
        </Box>
      )}
    </div>
  );
};

export default BookingsTable;
