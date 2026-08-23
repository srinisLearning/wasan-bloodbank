import React from 'react';
import { getCurrentUser } from '@/server-actions/users';
import { UpdatePassword } from '@/components/functional/update-password';

const RecipientProfilePage = async () => {
  const response = await getCurrentUser();

  if (!response.success) {
    return (
      <div className="p-8 max-w-4xl mx-auto text-red-500">
        Failed to load user profile: {response.message}
      </div>
    );
  }

  const userDetails = response.data;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-primary">{userDetails.name.toUpperCase()} Profile</h1>
      
      <div className="bg-white shadow-md rounded-lg p-6">
       {/*  <h2 className="text-xl font-semibold mb-4 border-b pb-2 text-gray-700">Personal Information</h2> */}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
          <div>
            <p className="text-sm text-gray-500 font-medium">Full Name</p>
            <p className="text-base text-gray-900">{userDetails.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Email Address</p>
            <p className="text-base text-gray-900">{userDetails.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Phone Number</p>
            <p className="text-base text-gray-900">{userDetails.mobile}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Role</p>
            <p className="text-base text-gray-900 capitalize">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {userDetails.role}
              </span>
            </p>
          </div>
        </div>
      </div>

      <UpdatePassword />
    </div>
  );
};

export default RecipientProfilePage;