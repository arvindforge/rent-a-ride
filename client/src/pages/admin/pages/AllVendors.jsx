import { DataGrid } from "@mui/x-data-grid";
import Box from "@mui/material/Box";
import { usersDB } from "../../../data/staticData";
import { Header } from "../components";

const AllVendors = () => {
  const vendors = usersDB.filter((u) => u.isVendor);

  const columns = [
    {
      field: "avatar",
      headerName: "Avatar",
      width: 80,
      renderCell: (params) => (
        <img
          src={params.value}
          style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" }}
          alt="vendor"
        />
      ),
    },
    { field: "username", headerName: "Vendor Name", width: 160 },
    { field: "email", headerName: "Email", width: 220 },
    { field: "phone", headerName: "Phone", width: 150 },
    { field: "address", headerName: "Address", width: 220 },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: () => (
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
          Active
        </span>
      ),
    },
  ];

  const rows = vendors.map((u) => ({
    id: u._id,
    avatar: u.profilePicture,
    username: u.username,
    email: u.email,
    phone: u.phoneNumber,
    address: u.adress,
  }));

  return (
    <div className="max-w-[1000px] p-10">
      <Header title="All Vendors" category="Vendors" />
      <Box sx={{ height: "100%", width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{ pagination: { paginationModel: { pageSize: 8 } } }}
          pageSizeOptions={[5, 8]}
          disableRowSelectionOnClick
          sx={{
            ".MuiDataGrid-columnSeparator": { display: "none" },
            "&.MuiDataGrid-root": { border: "none" },
          }}
        />
      </Box>
    </div>
  );
};

export default AllVendors;
