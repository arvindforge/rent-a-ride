import { useState } from "react";
import { useDispatch } from "react-redux";
import { setCompanyData, setDistrictData, setLocationData, setModelData } from "../redux/adminSlices/adminDashboardSlice/CarModelDataSlice";
import { setWholeData } from "../redux/user/selectRideSlice";
import { locationsDB } from "../data/staticData";

const useFetchLocationsLov = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);

  const fetchLov = () => {
    setIsLoading(true);
    const data = locationsDB;

    const models = data.filter((cur) => cur.type === "car").map((cur) => cur.model);
    dispatch(setModelData(models));

    const brand = data.filter((cur) => cur.type === "car").map((cur) => cur.brand);
    const uniqueBrand = [...new Set(brand)];
    dispatch(setCompanyData(uniqueBrand));

    const locations = data.filter((cur) => cur.type === "location").map((cur) => cur.location);
    dispatch(setLocationData(locations));

    const districts = data.filter((cur) => cur.type === "location").map((cur) => cur.district);
    const uniqueDistricts = [...new Set(districts)];
    dispatch(setDistrictData(uniqueDistricts));

    const wholeData = data.filter((cur) => cur.type === "location");
    dispatch(setWholeData(wholeData));

    setIsLoading(false);
  };

  return { fetchLov, isLoading };
};

export default useFetchLocationsLov;
