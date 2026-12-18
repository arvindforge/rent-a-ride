import Button from "@mui/material/Button";
import { useDispatch, useSelector } from "react-redux";
import { addVehicleClicked } from "../../../redux/adminSlices/actions";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import {
  setModelData,
  setCompanyData,
  setLocationData,
  setDistrictData, 
} from "../../../redux/adminSlices/adminDashboardSlice/CarModelDataSlice";
import { MenuItem } from "@mui/material";
import { vehiclesDB, locationsDB } from "../../../data/staticData"; // static data
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { IoMdClose } from "react-icons/io";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { setadminAddVehicleSuccess, setadminCrudError } from "../../../redux/adminSlices/adminDashboardSlice/StatusSlice";

export const fetchModelData = (dispatch) => {
  const models = locationsDB.filter((c) => c.type === "car").map((c) => c.model);
  dispatch(setModelData(models));

  const brands = locationsDB.filter((c) => c.type === "car").map((c) => c.brand);
  dispatch(setCompanyData([...new Set(brands)]));

  const locations = locationsDB.filter((c) => c.type === "location").map((c) => c.location);
  dispatch(setLocationData(locations));

  const districts = locationsDB.filter((c) => c.type === "location").map((c) => c.district);
  dispatch(setDistrictData([...new Set(districts)]));
};

const AddProductModal = () => {
  const { register, handleSubmit, control, reset } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAddVehicleClicked } = useSelector((state) => state.addVehicle);
  const { modelData, companyData, locationData, districtData } = useSelector(
    (state) => state.modelDataSlice
  );

  useEffect(() => {
    fetchModelData(dispatch);
    dispatch(addVehicleClicked(true));
  }, []);

  const onSubmit = (addData) => {
    try {
      const newVehicle = {
        _id: `veh_${Date.now()}`,
        name: addData.name,
        model: addData.model,
        company: addData.company,
        year_made: addData.year_made,
        transmition: addData.transmitionType,
        car_type: addData.carType,
        seats: Number(addData.Seats),
        fuel_type: addData.fuelType,
        registeration_number: addData.registeration_number,
        price: Number(addData.price),
        ratting: 4,
        base_package: addData.base_package || "Standard",
        car_title: addData.title || addData.name,
        car_description: addData.description || "",
        location: addData.vehicleLocation,
        district: addData.vehicleDistrict,
        image: ["https://via.placeholder.com/300x200?text=Vehicle"],
        isDeleted: "false",
        isAdminApproved: true,
      };
      vehiclesDB.push(newVehicle);
      dispatch(setadminAddVehicleSuccess(true));
      toast.success("Vehicle added!");
      reset();
    } catch (error) {
      dispatch(setadminCrudError(true));
      toast.error("Error adding vehicle");
    }
    dispatch(addVehicleClicked(false));
    navigate("/adminDashboard/allProduct");
  };

  const handleClose = () => {
    navigate("/adminDashboard/allProduct");
  };

  return (
    <>
      <Toaster />
      {isAddVehicleClicked && (
        <div>
          <button onClick={handleClose} className="relative left-10 top-5">
            <div className="padding-5 padding-2 rounded-full bg-slate-100 drop-shadow-md hover:shadow-lg hover:bg-blue-200 hover:translate-y-1 hover:translate-x-1">
              <IoMdClose style={{ fontSize: "30" }} />
            </div>
          </button>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="bg-white -z-10 max-w-[1000px] mx-auto">
              <Box
                sx={{
                  "& .MuiTextField-root": {
                    m: 4,
                    width: "25ch",
                    "@media (max-width: 640px)": { width: "30ch" },
                  },
                }}
                noValidate
                autoComplete="off"
              >
                <div>
                  <TextField required id="registeration_number" label="Registration Number" {...register("registeration_number")} />

                  <Controller control={control} name="company" render={({ field }) => (
                    <TextField {...field} required id="company" select label="Company" error={Boolean(!field.value)}>
                      {companyData.map((cur, idx) => <MenuItem value={cur} key={idx}>{cur}</MenuItem>)}
                    </TextField>
                  )} />

                  <TextField required id="name" label="Name" {...register("name")} />

                  <Controller control={control} name="model" render={({ field }) => (
                    <TextField {...field} required id="model" select label="Model" error={Boolean(!field.value)}>
                      {modelData.map((cur, idx) => <MenuItem value={cur} key={idx}>{cur}</MenuItem>)}
                    </TextField>
                  )} />

                  <TextField id="title" label="Title" {...register("title")} />
                  <TextField id="base_package" label="Base Package" {...register("base_package")} />
                  <TextField id="price" type="number" label="Price" {...register("price")} />
                  <TextField required id="year_made" type="number" label="Year Made" {...register("year_made")} />

                  <Controller control={control} name="fuelType" render={({ field }) => (
                    <TextField {...field} required id="fuel_type" select label="Fuel Type" error={Boolean(!field.value)}>
                      <MenuItem value="Petrol">Petrol</MenuItem>
                      <MenuItem value="Diesel">Diesel</MenuItem>
                      <MenuItem value="Electric">Electric</MenuItem>
                      <MenuItem value="CNG">CNG</MenuItem>
                    </TextField>
                  )} />
                </div>

                <div>
                  <Controller name="carType" control={control} render={({ field }) => (
                    <TextField {...field} required id="car_type" select label="Car Type" error={Boolean(!field.value)}>
                      <MenuItem value="Sedan">Sedan</MenuItem>
                      <MenuItem value="SUV">SUV</MenuItem>
                      <MenuItem value="Hatchback">Hatchback</MenuItem>
                    </TextField>
                  )} />

                  <Controller control={control} name="Seats" render={({ field }) => (
                    <TextField {...field} required id="seats" select label="Seats" error={Boolean(!field.value)}>
                      <MenuItem value="4">4</MenuItem>
                      <MenuItem value="5">5</MenuItem>
                      <MenuItem value="7">7</MenuItem>
                    </TextField>
                  )} />

                  <Controller control={control} name="transmitionType" render={({ field }) => (
                    <TextField {...field} required id="transmittion_type" select label="Transmission" error={Boolean(!field.value)}>
                      <MenuItem value="Automatic">Automatic</MenuItem>
                      <MenuItem value="Manual">Manual</MenuItem>
                    </TextField>
                  )} />

                  <Controller control={control} name="vehicleLocation" render={({ field }) => (
                    <TextField {...field} required id="vehicleLocation" select label="Location" error={Boolean(!field.value)}>
                      {locationData.map((cur, idx) => <MenuItem value={cur} key={idx}>{cur}</MenuItem>)}
                    </TextField>
                  )} />

                  <Controller control={control} name="vehicleDistrict" render={({ field }) => (
                    <TextField {...field} required id="vehicleDistrict" select label="District" error={Boolean(!field.value)}>
                      {districtData.map((cur, idx) => <MenuItem value={cur} key={idx}>{cur}</MenuItem>)}
                    </TextField>
                  )} />

                  <TextField
                    id="description" label="Description" multiline rows={4}
                    sx={{ width: "100%", "@media (min-width: 1280px)": { minWidth: 565 } }}
                    {...register("description")}
                  />
                </div>

                <div>
                  <Controller name="insurance_end_date" control={control} render={({ field }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker {...field} label="Insurance End Date" value={field.value || null} onChange={(date) => field.onChange(date)} textField={(props) => <TextField {...props} />} />
                    </LocalizationProvider>
                  )} />

                  <Controller control={control} name="Registeration_end_date" render={({ field }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker {...field} label="Registration End Date" value={field.value || null} onChange={(date) => field.onChange(date)} textField={(props) => <TextField {...props} />} />
                    </LocalizationProvider>
                  )} />

                  <Controller control={control} name="polution_end_date" render={({ field }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker {...field} label="Pollution End Date" value={field.value || null} onChange={(date) => field.onChange(date)} textField={(props) => <TextField {...props} />} />
                    </LocalizationProvider>
                  )} />
                </div>

                <div className="mt-10 flex justify-start items-center ml-7 mb-10">
                  <Button variant="contained" type="submit">Submit</Button>
                </div>
              </Box>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default AddProductModal;
