import React from "react";
import { ShieldCheckIcon } from "@heroicons/react/24/outline";

const SecurePaymentBadge = ({ showText = true }) => {
  return (
    <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
      <ShieldCheckIcon className="w-4 h-4 text-green-600" />
      {showText && <span>Secure Payment</span>}
    </div>
  );
};

export default SecurePaymentBadge;
