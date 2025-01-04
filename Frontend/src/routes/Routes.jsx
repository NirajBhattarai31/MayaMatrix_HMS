import React, { useContext, useEffect, useState } from "react";
import { Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import Login from "../pages/access/Login";
import ResetPassword from "../pages/access/ResetPassword";
import Frontdesk from "../pages/frontdesk/Frontdesk";
import GuestList from "../pages/guest/GuestList";
import AddCategory from "../pages/room/AddCategory";
import UpdateCategory from "../pages/room/UpdateCategory";
import AddSales from "../pages/inventory/AddSales";
import AddPurchase from "../pages/inventory/AddPurchase";
import InventoryStocks from "../pages/inventory/InventoryStocks";
import InventoryReports from "../pages/inventory/InventoryReports";
import AddItems from "../pages/inventory/AddItems";
import GuestDetails from "../pages/guest/GuestDetails";
import BookingGuest from "../pages/guest/BookingGuest";
import CheckIn from "../pages/guest/CheckIn";
import Dashboard from "../pages/dashboard/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import Error from "../pages/Error";
import Logout from "../pages/access/Logout";
import StorageContext from "../context/storage/StorageContext";
import Checkout from "../pages/guest/Checkout";
import BookingDetails from "../pages/guest/BookingDetails"
import SharedLayout from "../pages/access/SharedLayout";
import { useSelector } from "react-redux";

const MyRoutes = () => {
  // const context = useContext(StorageContext)
  // const { role } = context;

  const user = useSelector((store)=>store.user.user)
  const userRole = user?.role || null;

  const adminRoutes = (
    <>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/add-category" element={<AddCategory />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/frontdesk" element={<Frontdesk />} />
      <Route path="/update-category" element={<UpdateCategory />} />
      <Route path="/guest-list" element={<GuestList />} />
      <Route path="/check-in" element={<CheckIn></CheckIn>}></Route>
      <Route path="/add-sales" element={<AddSales></AddSales>}></Route>
      <Route path="/add-purchase" element={<AddPurchase></AddPurchase>}></Route>
      <Route path="/add-item" element={<AddItems></AddItems>}></Route>
      <Route
        path="/inventory-report"
        element={<InventoryReports></InventoryReports>}
      ></Route>
      <Route
        path="/inventory-stock"
        element={<InventoryStocks></InventoryStocks>}
      ></Route>
      <Route
        path="/guest-details/"
        element={<GuestDetails></GuestDetails>}
      ></Route>
      <Route
        path="/reservation-details"
        element={<BookingDetails></BookingDetails>}></Route>

      <Route
        path="/guest-booking"
        element={<BookingGuest></BookingGuest>}
      ></Route>
      <Route path="*" element={<Error />} />
    </>
  );

  const frontdeskRoutes = (
    <>
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/frontdesk" element={<Frontdesk />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/check-in" element={<CheckIn></CheckIn>}></Route>
      <Route
        path="/guest-details/"
        element={<GuestDetails></GuestDetails>}
      ></Route>
      <Route path="/guest-list" element={<GuestList />} />
      <Route
        path="/reservation-details"
        element={<BookingDetails></BookingDetails>}></Route>
      <Route
        path="/guest-booking"
        element={<BookingGuest></BookingGuest>}
      ></Route>
      <Route path="*" element={<Error />} />
    </>
  );

  const inventoryRoutes = (
    <>

      <Route path="/add-category" element={<AddCategory />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/add-sales" element={<AddSales></AddSales>}></Route>
      <Route path="/add-purchase" element={<AddPurchase></AddPurchase>}></Route>
      <Route
        path="/inventory-report"
        element={<InventoryReports></InventoryReports>}
      ></Route>
      <Route
        path="/inventory-stock"
        element={<InventoryStocks></InventoryStocks>}
      ></Route>
      <Route path="*" element={<Error />} />
    </>
  );
  const nullRoutes = (
    <>
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<Error />} />
    </>
  );

  let allowedRoutes;
  if (userRole === "admin") {
    allowedRoutes = adminRoutes;
  } else if (userRole === "front_desk") {
    allowedRoutes = frontdeskRoutes;
  } else if (userRole === "inventory") {
    allowedRoutes = inventoryRoutes;
  } else if (userRole === null) {
    allowedRoutes = inventoryRoutes;
  } else {
    return <Navigate to="/login" />;
  }
  return (
    <>
          <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route element={<ProtectedRoute />}>
        <Route element={<SharedLayout />}>{allowedRoutes}</Route>
        </Route>
      </Routes>





    </>
  );
};

export default MyRoutes;
