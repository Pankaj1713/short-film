import React from "react";
import Plans from "./plans";
import { useLocation } from "react-router-dom";

const PricePlans = () => {
  const { state } = useLocation();
  return (
    <div>
      <Plans title="Choose your plan" state={state} />
    </div>
  );
};

export default PricePlans;
