// src/pages/account/tabs/AddressTab.jsx
import React, { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";
import { useAccount } from "../context/AccountContext";
import { useToast } from "../../../context/ToastContext";
import AddressForm from "../../checkout/components/AddressForm";
import AddressCard from "../../checkout/components/AddressCard";

const AddressTab = () => {
  const { isDark } = useTheme();
  const {
    addresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
  } = useAccount();
  const { addToast } = useToast();

  const [isAdding, setIsAdding] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const handleAdd = async (addressData) => {
    const result = await addAddress(addressData);
    if (result.success) {
      addToast("Address added successfully", "success");
      setIsAdding(false);
    } else {
      addToast(result.error || "Failed to add address", "error");
    }
  };

  const handleUpdate = async (addressData) => {
    const result = await updateAddress(addressData);
    if (result.success) {
      addToast("Address updated successfully", "success");
      setEditingAddress(null);
    } else {
      addToast(result.error || "Failed to update address", "error");
    }
  };

  const handleDelete = async (addressId) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      const result = await deleteAddress(addressId);
      if (result.success) {
        addToast("Address deleted successfully", "success");
      } else {
        addToast(result.error || "Failed to delete address", "error");
      }
    }
  };

  const handleSetDefault = async (addressId) => {
    const result = await setDefaultAddress(addressId);
    if (result.success) {
      addToast("Default address updated", "success");
    } else {
      addToast(result.error || "Failed to update default address", "error");
    }
  };

  if (isAdding) {
    return (
      <div
        className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2
            className={`text-xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Add New Address
          </h2>
          <button
            onClick={() => setIsAdding(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            Cancel
          </button>
        </div>
        <AddressForm
          address={{}}
          onChange={(field, value) => {
            // We'll handle submission separately
          }}
          errors={{}}
        />
        <button
          onClick={() =>
            handleAdd({
              /* collect data */
            })
          }
          className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg"
        >
          Save Address
        </button>
      </div>
    );
  }

  if (editingAddress) {
    return (
      <div
        className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2
            className={`text-xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Edit Address
          </h2>
          <button
            onClick={() => setEditingAddress(null)}
            className="text-gray-500 hover:text-gray-700"
          >
            Cancel
          </button>
        </div>
        <AddressForm
          address={editingAddress}
          onChange={(field, value) => {
            setEditingAddress({ ...editingAddress, [field]: value });
          }}
          errors={{}}
        />
        <button
          onClick={() => handleUpdate(editingAddress)}
          className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg"
        >
          Update Address
        </button>
      </div>
    );
  }

  return (
    <div
      className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2
          className={`text-xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Saved Addresses
        </h2>
        <button
          onClick={() => setIsAdding(true)}
          className="text-green-600 hover:text-green-700 text-sm"
        >
          + Add New Address
        </button>
      </div>
      {addresses.length === 0 ? (
        <p
          className={`text-center py-8 ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          No saved addresses.
        </p>
      ) : (
        <div className="space-y-3">
          {addresses.map((addr) => (
            <AddressCard
              key={addr.id}
              address={addr}
              isSelected={addr.isDefault}
              showActions={true}
              onSelect={() => {}}
              onEdit={() => setEditingAddress(addr)}
              onDelete={() => handleDelete(addr.id)}
              onSetDefault={() => handleSetDefault(addr.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AddressTab;
