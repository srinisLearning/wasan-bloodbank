export const userRoles = [
  { label: "Admin", value: "admin" },
  { label: "Donor", value: "donor" },
  { label: "Recipient", value: "recipient" },
];

export const bloodGroups = [
  { label: "A+", value: "A+" },
  { label: "A-", value: "A-" },
  { label: "B+", value: "B+" },
  { label: "B-", value: "B-" },
  { label: "AB+", value: "AB+" },
  { label: "AB-", value: "AB-" },
  { label: "O+", value: "O+" },
  { label: "O-", value: "O-" },
];

export const urgencyLevels = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

export const requestStatusesMap = {
  pendingForApproval: "pending for approval",
  approved: "approved",
  rejected: "rejected",
  fulfilled: "fulfilled",
  cancelled: "cancelled",
  closed: "closed",
};

export const urgencyClassesMap:any = {
  low: "bg-green-100 text-green-800 border-green-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  high: "bg-red-100 text-red-800 border-red-200",
};


export const adminDashboardInitialData = {
  totalUsers: 0,
  totalRecipients: 0,
  totalDonors: 0,
  totalAdmins: 0,
  totalBloodRequests: 0,
  totalAmountOfBloodRequested: 0,
  totalDonations: 0,
  totalAmountOfBloodDonated: 0,
};

export const recipientDashboardInitialData = {
  totalBloodRequests: 0,
  pendingBloodRequests: 0,
  approvedBloodRequests: 0,
  totalAmountOfBloodRequested: 0,
  totalDonationsReceived: 0,
  totalAmountOfBloodReceived: 0,
};

export const donorDashboardInitialData = {
  totalDonations: 0,
  pendingDonations: 0,
  approvedDonations: 0,
  rejectedDonations: 0,
  totalAmountOfBloodDonated: 0,
};