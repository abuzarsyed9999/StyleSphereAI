import React, { useState } from "react";
import { useCheckout } from "../context/CheckoutContext";
import { useTheme } from "../../../context/ThemeContext";
import AddressForm from "../components/AddressForm";
import AddressCard from "../components/AddressCard";

// Mock saved addresses – in a real app, these would come from user profile
const savedAddresses = [
  {
    id: 1,
    fullName: "John Doe",
    phone: "9876543210",
    addressLine1: "123 Main Street",
    addressLine2: "Apartment 4B",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
  },
  {
    id: 2,
    fullName: "Jane Smith",
    phone: "9876543211",
    addressLine1: "456 Park Avenue",
    addressLine2: "",
    city: "Delhi",
    state: "Delhi",
    pincode: "110001",
  },
];

const AddressStep = ({ onNext, onBack }) => {
  const { isDark } = useTheme();
  const { shippingAddress, updateAddress, isAddressComplete } = useCheckout();

  const [useSaved, setUseSaved] = useState(savedAddresses.length > 0);
  const [selectedAddressId, setSelectedAddressId] = useState(
    savedAddresses[0]?.id || null,
  );
  const [errors, setErrors] = useState({});

  // Validate current address
  const validate = () => {
    const newErrors = {};
    const address = useSaved
      ? savedAddresses.find((a) => a.id === selectedAddressId)
      : shippingAddress;

    if (!address?.fullName) newErrors.fullName = "Full name is required";
    if (!address?.phone) newErrors.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(address.phone))
      newErrors.phone = "Enter a valid 10-digit mobile number";
    if (!address?.addressLine1)
      newErrors.addressLine1 = "Address line 1 is required";
    if (!address?.city) newErrors.city = "City is required";
    if (!address?.state) newErrors.state = "State is required";
    if (!address?.pincode) newErrors.pincode = "Pincode is required";
    else if (!/^\d{6}$/.test(address.pincode))
      newErrors.pincode = "Enter a valid 6-digit pincode";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      if (useSaved) {
        const selected = savedAddresses.find((a) => a.id === selectedAddressId);
        updateAddress(selected);
      }
      onNext();
    }
  };

  const handleAddressChange = (field, value) => {
    updateAddress({ [field]: value });
    // Clear error for this field if present
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  return (
    <div>
      <h2
        className={`text-xl font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        Shipping Address
      </h2>

      {savedAddresses.length > 0 && (
        <div className="mb-6">
          <div className="flex gap-4 mb-4">
            <button
              onClick={() => setUseSaved(true)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                useSaved
                  ? "bg-green-600 text-white"
                  : `${isDark ? "bg-gray-800 text-gray-300" : "bg-gray-200 text-gray-700"}`
              }`}
            >
              Use Saved Address
            </button>
            <button
              onClick={() => setUseSaved(false)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                !useSaved
                  ? "bg-green-600 text-white"
                  : `${isDark ? "bg-gray-800 text-gray-300" : "bg-gray-200 text-gray-700"}`
              }`}
            >
              Enter New Address
            </button>
          </div>

          {useSaved && (
            <div className="space-y-3">
              {savedAddresses.map((addr) => (
                <AddressCard
                  key={addr.id}
                  address={addr}
                  isSelected={selectedAddressId === addr.id}
                  onSelect={() => setSelectedAddressId(addr.id)}
                  showActions={false}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {!useSaved && (
        <AddressForm
          address={shippingAddress}
          onChange={handleAddressChange}
          errors={errors}
        />
      )}

      <div className="flex gap-4 mt-6">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors"
        >
          Continue to Shipping
        </button>
      </div>
    </div>
  );
};

export default AddressStep;
