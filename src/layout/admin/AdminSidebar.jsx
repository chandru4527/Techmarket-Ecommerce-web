import React, { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

// icons
import { MdClose, MdExpandMore, MdLogout } from "react-icons/md";

// components
import Button from "../../components/Button";
import Image from "../../components/media/Image";
import Confirmation from "../../modals/Confirmation";

// hook
import { useCurrentUser, useLogout } from "../../hooks/useAuth";

// theme
import theme from '../../theme/theme';

// store
import useSidebarStore from "../../store/useSidebarStore";
import useModalStore from "../../store/useModalStore";

// utils
import toastify from "../../utils/toastify";

// menu items
import menuItems from "./sidebarItems";

const AdminSidebar = () => {

  const navigate = useNavigate();
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const { openModal, closeModal, setActionLoading } = useModalStore();
  const { isCollapsed, isMobileOpen, toggleCollapse, closeMobileSidebar, } = useSidebarStore();

  const mainLogo = 'https://res.cloudinary.com/dhlflr2cc/image/upload/v1794815364/logo_ryji08.png';
  const miniLogo = 'https://res.cloudinary.com/dhlflr2cc/image/upload/v1794583040/Teck_logo_mini-modified_y8vhmp.png';


  const { data: user } = useCurrentUser();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const isAdmin = user?.role === "admin";
  const permissions = user?.permissions || [];

  useEffect(() => {
    if (isCollapsed && !isMobileOpen) {
      setOpenMenu(null);
      return;
    }

    const activeParent = menuItems.find((item) =>
      item.children?.some((child) =>
        location.pathname.startsWith(child.path)
      )
    );

    if (activeParent) {
      setOpenMenu(activeParent.label);
    }
  }, [location.pathname, isCollapsed, isMobileOpen]);

  const showText = !isCollapsed || isMobileOpen;

  const handleAccordion = (label) => {
    if (isCollapsed && !isMobileOpen) {
      toggleCollapse();
      setOpenMenu(label);
      return;
    }

    setOpenMenu((prev) => (prev === label ? null : label));
  };

  const closeAllAccordions = () => {
    setOpenMenu(null);
  };

  const filteredMenuItems = menuItems
    .map((item) => {
      if (isAdmin || item.alwaysVisible) {
        return item;
      }

      if (item.children) {
        const filteredChildren = item.children.filter((child) =>
          permissions.includes(child.permission)
        );

        return filteredChildren.length > 0
          ? { ...item, children: filteredChildren }
          : null;
      }

      return permissions.includes(item.permission) ? item : null;
    })
    .filter(Boolean);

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

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-99 bg-black/40 lg:hidden"
          onClick={closeMobileSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-99 flex h-screen w-64 flex-col overflow-hidden ${theme.gradient}
          transition-all duration-300 ease-in-out
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:sticky lg:top-0 lg:translate-x-0
          ${isCollapsed ? "lg:w-20" : "lg:w-64"}`}
      >
        {/* Header */}
        <div
          className={`flex h-17 min-h-17 shrink-0 items-center ${showText ? "justify-between px-4" : "justify-center px-2 "
            }`}
        >
          <NavLink
            to="/admin"
            className="flex h-full min-w-0 items-center justify-center"
            onClick={() => {
              closeAllAccordions();
              closeMobileSidebar();
            }}
          >
            <Image
              src={showText ? mainLogo : miniLogo}
              alt="logo"
              className={`object-contain ${showText ? "h-10  rounded" : "h-10"
                }`}
            />
          </NavLink>

          {/* Mobile Close */}
          <Button
            type="button"
            variant="transparent"
            onClick={closeMobileSidebar}
            icon={MdClose}
            iconSize={25}
            className={`cursor-pointer p-2! text-white lg:hidden
            hover:rotate-180 transition-all`}
          />
        </div>

        {/* Menu Title */}
        {showText && (
          <div className="shrink-0 px-5 py-3 text-xs font-semibold uppercase text-white">
            Menu
          </div>
        )}

        {/* Scroll Area */}
        <div className="scrollbar-none min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 pb-10">
          <nav className="space-y-2">
            {filteredMenuItems.map((item) => {
              const isParentActive = item.children?.some((child) =>
                location.pathname.startsWith(child.path)
              );

              return (
                <div key={item.label}>
                  {item.children ? (
                    <>
                      {/* Accordion Header */}
                      <button
                        type="button"
                        onClick={() => handleAccordion(item.label)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded px-4 py-2.5 text-sm transition-all duration-300 ${isParentActive
                          ? `bg-white font-semibold ${theme.text_primary}`
                          : `text-white hover:bg-white ${theme.text_primary_hover}`
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex shrink-0 items-center justify-center text-xl">
                            <item.icon />
                          </span>

                          {showText && (
                            <span className="whitespace-nowrap">
                              {item.label}
                            </span>
                          )}
                        </div>

                        {showText && (
                          <MdExpandMore
                            className={`cursor-pointer text-xl transition-transform duration-300 ${openMenu === item.label ? "rotate-180" : ""
                              }`}
                          />
                        )}
                      </button>

                      {/* Accordion Content */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ${!isCollapsed && openMenu === item.label
                          ? "mt-1 max-h-250"
                          : "max-h-0"
                          }`}
                      >
                        <div className="ml-10 space-y-1">
                          {item.children.map((child, index) => (
                            <NavLink
                              key={`${child.path}-${index}`}
                              to={child.path}
                              onClick={() => {
                                setOpenMenu(item.label);
                                closeMobileSidebar();
                              }}
                              className={({ isActive }) =>
                                `flex items-center rounded px-4 py-2.5 text-sm transition-all duration-300 ${isActive
                                  ? `bg-white font-semibold ${theme.text_primary}`
                                  : `text-white hover:bg-white  ${theme.text_primary_hover}`
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Normal Menu Item */
                    <NavLink
                      to={item.path}
                      end={item.path === "/admin"}
                      onClick={() => {
                        closeAllAccordions();
                        closeMobileSidebar();
                      }}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded px-4 py-2.5 text-sm transition-all duration-300 ${isActive
                          ? `bg-white font-semibold ${theme.text_primary}`
                          : `text-white hover:bg-white  ${theme.text_primary_hover}`
                        }`
                      }
                    >
                      <span className="flex shrink-0 items-center justify-center text-xl">
                        <item.icon />
                      </span>

                      {showText && (
                        <span className="whitespace-nowrap">
                          {item.label}
                        </span>
                      )}
                    </NavLink>
                  )}
                </div>
              );
            })}

            {/* Logout Menu Item */}
            <div className="pt-3 mt-3 border-t border-white/20">
              <Button
                type="button"
                variant="transparent"
                icon={MdLogout}
                iconSize={21}
                text={showText ? (isLoggingOut ? "Logging out..." : "Logout") : ""}
                disabled={isLoggingOut}
                onClick={handleLogout}
                className="flex w-full items-center justify-start gap-3 rounded px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white hover:text-red-600 disabled:opacity-60"
              />
            </div>

          </nav>

        </div>

      </aside>

    </>
  );
};

export default AdminSidebar;