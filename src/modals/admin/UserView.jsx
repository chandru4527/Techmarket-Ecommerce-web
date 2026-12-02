import React from "react";

// icons
import {
  MdAdminPanelSettings, MdCake, MdCalendarMonth, MdEmail, MdFemale, MdLocationOn,
  MdMale, MdPerson, MdPersonOff, MdPhone, MdUpdate, MdVerifiedUser,
} from "react-icons/md";

// components
import Badge from "../../components/Badge";
import Image from "../../components/media/Image";
import EmptyState from "../../components/EmptyState";

// utils
import { formatDate } from "../../utils/formatters";

const UserView = ({ user = null }) => {

  if (!user) {
    return (
      <EmptyState
        icon={MdPerson}
        iconSize={26}
        variant="minimal"
        size="md"
        title="No User Found"
        description="User information is not available."
      />
    );
  }

  const details = [
    {
      label: "Full Name",
      value: user.name,
      icon: MdPerson,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
    },
    {
      label: "Email Address",
      value: user.email,
      icon: MdEmail,
      iconColor: "text-rose-600",
      iconBg: "bg-rose-50",
    },
    {
      label: "Mobile Number",
      value: user.mobile,
      icon: MdPhone,
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-50",
    },
    {
      label: "Role",
      value: user.role,
      icon: MdAdminPanelSettings,
      iconColor: "text-indigo-600",
      iconBg: "bg-indigo-50",
      capitalize: true,
    },
    {
      label: "Date of Birth",
      value: user.dateOfBirth ? formatDate(user.dateOfBirth) : "",
      icon: MdCake,
      iconColor: "text-pink-600",
      iconBg: "bg-pink-50",
    },
    {
      label: "Address",
      value: [
        user.address?.street,
        user.address?.city,
        user.address?.state,
        user.address?.pincode,
        user.address?.country,
      ].filter(Boolean).join(", "),
      icon: MdLocationOn,
      iconColor: "text-orange-600",
      iconBg: "bg-orange-50",
      fullWidth: true,
    },
    {
      label: "Gender",
      value: user.gender,
      icon: user.gender?.toLowerCase() === "male" ? MdMale : MdFemale,
      iconColor: user.gender?.toLowerCase() === "male" ? "text-sky-600" : "text-pink-600",
      iconBg: user.gender?.toLowerCase() === "male" ? "bg-sky-50" : "bg-pink-50",
      capitalize: true,
    },
    {
      label: "Account Created",
      value: user.createdAt ? formatDate(user.createdAt) : "",
      icon: MdCalendarMonth,
      iconColor: "text-teal-600",
      iconBg: "bg-teal-50",
    },
    {
      label: "Last Updated",
      value: user.updatedAt ? formatDate(user.updatedAt) : "",
      icon: MdUpdate,
      iconColor: "text-amber-600",
      iconBg: "bg-amber-50",
    },
    {
      label: "Last Login",
      value: user.lastLogin ? formatDate(user.lastLogin) : "",
      icon: MdVerifiedUser,
      iconColor: "text-cyan-600",
      iconBg: "bg-cyan-50",
    },
  ];

  return (
    <div className="mx-auto overflow-hidden">

      {/* Profile Header */}
      <div className="relative rounded-md border-b border-gray-100 bg-linear-to-r from-blue-50 via-blue-50 to-blue-100
       p-5">
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <div className="relative shrink-0">
            <div className="rounded-lg border-4 border-white shadow-md">
              <Image
                src={user.profileImage?.url}
                alt={user.name || "User"}
                className="h-24 w-24 rounded-md object-cover sm:h-28 sm:w-28"
              />
            </div>
          </div>

          <div className="min-w-0 flex-1 text-center sm:text-left">
            <h3 className="wrap-break-word text-xl font-bold text-gray-900 sm:text-2xl">
              {user.name || "Unnamed User"}
            </h3>
            <p className="wrap-break-word text-sm font-semibold text-gray-600">
              {user.email || "No email"}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <Badge
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${user.isActive
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                  }`}
              >
                {user.isActive ? (
                  <MdVerifiedUser className="text-base" />
                ) : (
                  <MdPersonOff className="text-base" />
                )}
                {user.isActive ? "Active" : "Inactive"}
              </Badge>

              <Badge className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1.5 text-xs font-semibold capitalize text-indigo-700">
                <MdAdminPanelSettings className="text-base" />
                {user.role || "User"}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="mt-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`group flex min-w-0 items-start gap-2 rounded-md border border-gray-100 bg-gray-50/70 p-3 transition-colors hover:border-gray-200 hover:bg-white ${item.fullWidth ? "sm:col-span-2" : ""
                  }`}
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${item.iconBg}`}>
                  <Icon className={`text-xl ${item.iconColor}`} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500">
                    {item.label}
                  </p>
                  <p
                    className={`mt-1 wrap-break-word text-sm font-semibold text-gray-800 ${item.capitalize ? "capitalize" : ""
                      }`}
                  >
                    {item.value || "Not provided"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default UserView;