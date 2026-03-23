import React from "react";
import { ArrowPathIcon } from "@heroicons/react/24/outline";

const ReturnPolicyBadge = ({ showText = true }) => {
  return (
    <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
      <ArrowPathIcon className="w-4 h-4 text-blue-600" />
      {showText && <span>30 Days Return</span>}
    </div>
  );
};

export default ReturnPolicyBadge;
