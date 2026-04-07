/* eslint-disable no-plusplus */
import { selectUserData } from "@src/store/slices/auth.slice";
import { loadVendorData } from "@src/store/slices/vendorsData.slice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useVendorProfileCompletionPercentage = () => {
  const userData = useSelector(selectUserData);
  const dispatch = useDispatch();

  useEffect(() => {
    let completedFields = 0;
    let totalFields = 0;

    Object.keys(userData || {})?.forEach((key) => {
      totalFields++;
      if (userData[key] !== null && userData[key] !== "") {
        completedFields++;
      }
    });

    const profileCompletedPercentage = Math.floor((completedFields / totalFields) * 100);
    dispatch(
      loadVendorData({
        profileCompletedPercentage,
      })
    );
  }, [dispatch, userData]);
};
