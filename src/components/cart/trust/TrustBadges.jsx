import React from "react";
import SecurePaymentBadge from "./SecurePaymentBadge";
import ReturnPolicyBadge from "./ReturnPolicyBadge";

const TrustBadges = ({ orientation = "horizontal", showLabels = true }) => {
  const orientationClass =
    orientation === "horizontal"
      ? "flex flex-row gap-4"
      : "flex flex-col gap-2";

  return (
    <div className={`${orientationClass} text-center`}>
      <SecurePaymentBadge showText={showLabels} />
      <ReturnPolicyBadge showText={showLabels} />
    </div>
  );
};

export default TrustBadges;
