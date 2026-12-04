import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

// icons
import {
  MdEdit, MdEmail, MdPerson, MdPhone, MdBadge, MdVerifiedUser, MdLogout,
  MdLockReset, MdLock, MdCake, MdMale, MdFemale, MdCalendarMonth, MdUpdate,
  MdAdminPanelSettings
} from "react-icons/md";

// components
import Badge from "../../components/Badge";
import Button from "../../components/Button";
import Container from "../../components/Container";
import EmptyState from "../../components/EmptyState";
import Image from "../../components/media/Image";
import PageHeader from "../../components/PageHeader";


// modal screens
import EditProfile from "../../modals/admin/EditProfile";
import PasswordChange from "../../modals/admin/PasswordChange";
import Confirmation from "../../modals/Confirmation";

// hooks
import { useCurrentUser, useLogout } from "../../hooks/useAuth";

// store
import useModalStore from "../../store/useModalStore";

// utils
import { formatDate } from "../../utils/formatters";
import toastify from "../../utils/toastify";

// img
import images from "../../theme/images";




const AdminProfile = () => {

  const navigate = useNavigate();

  const { openModal, closeModal, setActionLoading } = useModalStore();

  const { data: admin, isFetching, isError, error, refetch } = useCurrentUser();
  const { mutateAsync: logout, } = useLogout();

  const isSubAdmin = admin?.role === "sub-admin";

  const personalDetails = [
    {
      label: "Full Name",
      value: admin?.name || "Not provided",
      icon: MdPerson,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
    },
    {
      label: "Email Address",
      value: admin?.email || "Not provided",
      icon: MdEmail,
      iconColor: "text-rose-600",
      iconBg: "bg-rose-50",
    },
    {
      label: "Mobile Number",
      value: admin?.mobile || "Not provided",
      icon: MdPhone,
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-50",
    },
    // {
    //   label: "Role",
    //   value: admin?.role || "Not available",
    //   icon: MdBadge,
    //   iconColor: "text-indigo-600",
    //   iconBg: "bg-indigo-50",
    //   capitalize: true,
    // },
    {
      label: "Date of Birth",
      value: admin?.dateOfBirth ? formatDate(admin.dateOfBirth) : "Not available",
      icon: MdCake,
      iconColor: "text-pink-600",
      iconBg: "bg-pink-50",
    },
    {
      label: "Gender",
      value: admin?.gender || "Not provided",
      icon: admin?.gender?.toLowerCase() === "male" ? MdMale : MdFemale,
      iconColor: admin?.gender?.toLowerCase() === "male" ? "text-sky-600" : "text-pink-600",
      iconBg: admin?.gender?.toLowerCase() === "male" ? "bg-sky-50" : "bg-pink-50",
      capitalize: true,
    },
    {
      label: "Account Created",
      value: admin?.createdAt ? formatDate(admin.createdAt) : "Not available",
      icon: MdCalendarMonth,
      iconColor: "text-teal-600",
      iconBg: "bg-teal-50",
    },
    {
      label: "Last Updated",
      value: admin?.updatedAt ? formatDate(admin.updatedAt) : "Not available",
      icon: MdUpdate,
      iconColor: "text-amber-600",
      iconBg: "bg-amber-50",
    },
    {
      label: "Last Login",
      value: admin?.lastLogin ? formatDate(admin.lastLogin) : "Not available",
      icon: MdVerifiedUser,
      iconColor: "text-cyan-600",
      iconBg: "bg-cyan-50",
    },
  ];

  // Edit profile
  const handleEditProfile = () => {
    const formId = "edit-profile-form";

    openModal({
      title: "Edit Profile",
      size: "lg",
      icon: MdPerson,
      formId,
      content: <EditProfile key={admin.id} admin={admin} formId={formId} />,
      action: {
        label: "Update",
        variant: "success",
        loadingText: "Updating..."
      }
    });
  };

  // Change password
  const handleChangePassword = () => {
    const formId = "change-password-form";

    openModal({
      title: "Change Password",
      icon: MdLock,
      content: <PasswordChange key="change-password" formId={formId} />,
      size: "md",
      formId,
      action: {
        label: "Update Password",
        variant: "success",
        loadingText: "Updating..."
      }
    });
  };

  // logout
  const handleLogout = () => {
    openModal({
      title: "Logout",
      icon: MdLogout,
      content: (
        <Confirmation
          icon={MdLogout}
          variant="danger"
          title="Logout Account"
          message="Are you sure you want to logout from Admin account?"
        />
      ),
      size: "md",
      action: {
        label: "Logout",
        variant: "danger",
        loadingText: "Logging Out...",
        onClick: async () => {
          setActionLoading(true);

          try {
            await logout();
            closeModal();
            navigate("/", { replace: true });
            toastify.success("Logged out successfully!");
          } catch (error) {
            toastify.error(
              error?.response?.data?.message ||
              error?.message ||
              "Failed to logout. Please try again."
            );
          } finally {
            setActionLoading(false);
          }
        },
      },
    });
  };

  // Error state
  if (isError) {
    return (
      <EmptyState
        icon={MdAdminPanelSettings}
        title="Failed to Load Admin profile"
        variant="minimal"
        description={error?.message || "Something went wrong while fetching admin records. Please try again."}
        size="md"
        action={
          <Button
            type="button"
            variant="theme"
            onClick={refetch}
            disabled={isFetching}
            text={isFetching ? "Retrying..." : "Try Again"}
          />
        }
      />
    );
  }

  return (
    <div className="space-y-5">

      <PageHeader
        title="My Profile"
        titleIcon={MdPerson}
        description="Manage your personal information and account security."

        onClick={handleEditProfile}
        actionDisabled={isSubAdmin}
        actionLabel="Edit Profile"
        actionVariant="theme"
        actionIcon={MdEdit}
      />

      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      >
        <Container className="overflow-hidden rounded-md border border-gray-200 p-0 shadow-sm">
          <div
            className="relative overflow-hidden bg-center bg-cover bg-no-repeat p-5"
            style={{ backgroundImage: `url(${images.banners.profile})` }}
          >

            <div className="relative flex items-center gap-5">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-md border-4 border-white/90 bg-white/10 shadow-xl sm:h-32 sm:w-32">
                {admin?.profileImage ? (
                  <Image
                    src={admin?.profileImage}
                    alt={admin?.name || "Admin"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <MdPerson size={60} className="text-white" />
                )}
              </div>

              <div className="min-w-0 flex-1 text-center sm:text-left">

                <h2 className="wrap-break-word text-xl font-bold uppercase text-white md:text-3xl">
                  {admin?.name || "Admin"}
                </h2>

                <p className="mt-2 break-all text-sm text-blue-100">
                  {admin?.email || "No email available"}
                </p>

                <div className="mt-4 flex flex-wrap justify-start items-center gap-2">

                  <Badge variant="purple">
                    <MdBadge size={15} />
                    {admin?.role || "Admin"}
                  </Badge>
                  <Badge
                    variant={admin?.isActive ? "success" : "danger"}
                    appearance="solid"
                    text={admin?.isActive ? "Active" : "Inactive"}
                  />

                </div>

              </div>

            </div>
          </div>

        </Container>

      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        className="grid grid-cols-1 gap-5 xl:grid-cols-3"
      >
        {/* Personal Information */}
        <Container className="rounded-md border border-gray-200 p-5 shadow-sm sm:p-6 xl:col-span-2">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Personal Information
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Your personal and contact details.
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {personalDetails.map(({ label, value, icon: Icon, iconBg, iconColor, capitalize, fullWidth }) => (
              <div
                key={label}
                className={`flex min-w-0 items-center gap-3 rounded-md border border-gray-100 bg-gray-50/70 p-4 transition hover:border-blue-100 hover:bg-blue-50/40 ${fullWidth ? "sm:col-span-2" : ""}`}
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md
                   bg-white shadow-sm ${iconColor}`}>
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500">{label}</p>
                  <p className={`mt-1 wrap-break-words text-sm font-semibold text-gray-800 ${capitalize ? "capitalize" : ""}`}>
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </Container>

        {/* Account Settings */}
        <div className="space-y-6">

          {/* Account Security */}
          <Container className="rounded-md border border-gray-200 p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <MdLock size={22} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Account Security</h3>
                <p className="text-xs text-gray-500">
                  Keep your account secure.
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white text-emerald-600 shadow-sm">
                  <MdVerifiedUser size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800">
                    Password Protection
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Your account is protected with a password.
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-gray-500">
                Update your password regularly to help protect your account from unauthorized access.
              </p>

              <Button
                type="button"
                variant="primary"
                icon={MdLockReset}
                text="Change Password"
                className="mt-4 w-full bg-linear-to-r from-[#015BFA] to-[#061336] text-white shadow-md transition-all duration-300 hover:shadow-lg"
                disabled={isSubAdmin}
                onClick={handleChangePassword}
              />
            </div>
          </Container>

          {/* Logout */}
          <Container className="rounded-md border border-gray-200 p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-red-50 text-red-600">
                <MdLogout size={22} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Sign Out</h3>
                <p className="text-xs text-gray-500">
                  Manage your current session.
                </p>
              </div>
            </div>

            <div>

              <p className="text-xs leading-5 text-gray-500">
                You will need to sign in again to access your admin dashboard.
              </p>

              <Button
                type="button"
                variant="danger"
                icon={MdLogout}
                text="Logout Account"
                onClick={handleLogout}
                className="mt-4 w-full bg-linear-to-r from-red-500 via-red-700 to-red-900 text-white shadow-md transition-all duration-300 hover:shadow-lg"
              />
            </div>
          </Container>
        </div>

      </motion.div>
    </div >
  );
};

export default AdminProfile;