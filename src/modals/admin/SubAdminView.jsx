import React from "react";

// icons
import {
    MdAdminPanelSettings,
    MdCalendarMonth,
    MdEmail,
    MdPhone,
    MdPerson,
    MdPersonOff,
    MdUpdate,
    MdVerifiedUser,
    MdSecurity,
} from "react-icons/md";

// components
import Badge from "../../components/Badge";
import EmptyState from "../../components/EmptyState";

// utils
import { formatDate } from "../../utils/formatters";

const SubAdminView = ({ subAdmin = null }) => {
    
    if (!subAdmin) {
        return (
            <EmptyState
                icon={MdAdminPanelSettings}
                iconSize={26}
                variant="minimal"
                size="md"
                title="No Sub Admin Found"
                description="Sub admin information is not available."
            />
        );
    }

    const details = [
        {
            label: "Full Name",
            value: subAdmin.name,
            icon: MdPerson,
            iconColor: "text-blue-600",
            iconBg: "bg-blue-50",
        },
        {
            label: "Email Address",
            value: subAdmin.email,
            icon: MdEmail,
            iconColor: "text-rose-600",
            iconBg: "bg-rose-50",
        },
        {
            label: "Mobile Number",
            value: subAdmin.mobile,
            icon: MdPhone,
            iconColor: "text-emerald-600",
            iconBg: "bg-emerald-50",
        },
        {
            label: "Role",
            value: subAdmin.role,
            icon: MdAdminPanelSettings,
            iconColor: "text-indigo-600",
            iconBg: "bg-indigo-50",
            capitalize: true,
        },
        {
            label: "Account Created",
            value: subAdmin.createdAt ? formatDate(subAdmin.createdAt) : "",
            icon: MdCalendarMonth,
            iconColor: "text-teal-600",
            iconBg: "bg-teal-50",
        },
        {
            label: "Last Updated",
            value: subAdmin.updatedAt ? formatDate(subAdmin.updatedAt) : "",
            icon: MdUpdate,
            iconColor: "text-amber-600",
            iconBg: "bg-amber-50",
        },
        {
            label: "Last Login",
            value: subAdmin.lastLogin ? formatDate(subAdmin.lastLogin) : "",
            icon: MdVerifiedUser,
            iconColor: "text-cyan-600",
            iconBg: "bg-cyan-50",
        },
    ];

    const permissions = subAdmin.permissions || [];

    return (
        <div className="mx-auto overflow-hidden">
            {/* Profile Header */}
            <div className="relative rounded-md border-b border-gray-100 bg-linear-to-r from-blue-50 via-blue-50 to-blue-100 p-5">
                <div className="flex flex-col items-center gap-5 sm:flex-row">
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-md border-4 border-white bg-white text-blue-600 shadow-md sm:h-28 sm:w-28">
                        <MdAdminPanelSettings className="text-5xl sm:text-6xl" />
                    </div>

                    <div className="min-w-0 flex-1 text-center sm:text-left">
                        <h3 className="wrap-break-word text-xl font-bold text-gray-900 sm:text-2xl">
                            {subAdmin.name || "Unnamed Sub Admin"}
                        </h3>
                        <p className="wrap-break-word text-sm font-semibold text-gray-600">
                            {subAdmin.email || "No email"}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                            <Badge
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                                    subAdmin.isActive
                                        ? "bg-emerald-100 text-emerald-700"
                                        : "bg-red-100 text-red-700"
                                }`}
                            >
                                {subAdmin.isActive ? (
                                    <MdVerifiedUser className="text-base" />
                                ) : (
                                    <MdPersonOff className="text-base" />
                                )}
                                {subAdmin.isActive ? "Active" : "Inactive"}
                            </Badge>

                            <Badge className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1.5 text-xs font-semibold capitalize text-indigo-700">
                                <MdAdminPanelSettings className="text-base" />
                                {subAdmin.role || "Sub Admin"}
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
                                className="group flex min-w-0 items-start gap-2 rounded-md border border-gray-100 bg-gray-50/70 p-3 transition-colors hover:border-gray-200 hover:bg-white"
                            >
                                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${item.iconBg}`}>
                                    <Icon className={`text-xl ${item.iconColor}`} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-medium text-gray-500">
                                        {item.label}
                                    </p>
                                    <p className={`mt-1 wrap-break-word text-sm font-semibold text-gray-800 ${item.capitalize ? "capitalize" : ""}`}>
                                        {item.value || "Not provided"}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Permissions */}
            <div className="mt-5 rounded-md border border-gray-100 bg-gray-50/70 p-4">
                <div className="mb-3 flex items-center gap-2">
                    <MdSecurity className="text-xl text-indigo-600" />
                    <h4 className="text-sm font-semibold text-gray-800">
                        Assigned Permissions
                    </h4>
                </div>

                {permissions.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {permissions.map((permission) => (
                            <Badge
                                key={permission}
                                className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-semibold capitalize text-blue-700"
                            >
                                {permission.replace(/-/g, " ")}
                            </Badge>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">
                        No permissions assigned.
                    </p>
                )}
            </div>
        </div>
    );
};

export default SubAdminView;