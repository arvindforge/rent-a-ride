import { Routes, Route } from "react-router-dom";
import { Navbar, SideBar } from "../components/index.jsx";
import {
  AllVehicles, AllUsers, AllVendors, Calender,
  ColorPicker, Customers, Editor, VenderVehicleRequests,
} from "../pages";
import { useSelector } from "react-redux";
import AdminHomeMain from "../pages/AdminHomeMain.jsx";
import Bookings from "../components/Bookings.jsx";
import Line from "../pages/Charts/Line.jsx";
import Area from "../pages/Charts/Area.jsx";
import Bar from "../pages/Charts/Bar.jsx";
import PieChart from "../pages/Charts/Pie.jsx";
import Financial from "../pages/Charts/Financial.jsx";
import ColorMapping from "../pages/Charts/ColorMapping.jsx";
import Pyramid from "../pages/Charts/Pyramid.jsx";
import StackedChart from "../pages/Charts/Stacked.jsx";

function AdminDashNew() {
  const { activeMenu } = useSelector((state) => state.adminDashboardSlice);

  return (
    <div>
      <div className="flex relative dark:bg-main-dark-bg">
        {activeMenu ? (
          <div className="w-72 fixed sidebar dark:bg-secondary-dark-bg">
            <SideBar />
          </div>
        ) : (
          <div className="w-0 dark:bg-secondary-dark-bg">
            <SideBar />
          </div>
        )}

        <div className={`dark:bg-white bg-white min-h-screen w-full ${activeMenu ? "ml-72 md:ml-72" : "flex-2"}`}>
          <div className="fixed md:static bg-white w-full">
            <Navbar />
          </div>

          <div className="main_section mx-8">
            <Routes>
              <Route path="/" element={<AdminHomeMain />} />
              <Route path="/adminHome" element={<AdminHomeMain />} />
              <Route path="/allProduct" element={<AllVehicles />} />
              <Route path="/allUsers" element={<AllUsers />} />
              <Route path="/allVendors" element={<AllVendors />} />
              <Route path="/calender" element={<Calender />} />
              <Route path="/colorPicker" element={<ColorPicker />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/editor" element={<Editor />} />
              <Route path="/vendorVehicleRequests" element={<VenderVehicleRequests />} />
              <Route path="/orders" element={<Bookings />} />
              {/* Chart routes */}
              <Route path="/line" element={<Line />} />
              <Route path="/area" element={<Area />} />
              <Route path="/bar" element={<Bar />} />
              <Route path="/pie" element={<PieChart />} />
              <Route path="/financial" element={<Financial />} />
              <Route path="/color-mapping" element={<ColorMapping />} />
              <Route path="/pyramid" element={<Pyramid />} />
              <Route path="/stacked" element={<StackedChart />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashNew;
