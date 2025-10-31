import React from "react";
import { useGlobalContext } from "../Context/UserContext";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Sidebar = ({ setIsEdit, setFormData }) => {
  const {
    user,
    userLogout,
    tabSelected,
    setTabSelected,
    openMenu,
    setOpenMenu,
    menuItems,
  } = useGlobalContext();

  // Animation variants
  const sidebarVariants = {
    hidden: { 
      x: -80, 
      opacity: 0,
      scale: 0.95
    },
    visible: { 
      x: 0, 
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.4, 
        ease: [0.25, 0.1, 0.25, 1],
        when: "beforeChildren"
      }
    },
    exit: {
      x: -80,
      opacity: 0,
      scale: 0.95,
      transition: { 
        duration: 0.3,
        ease: "easeIn"
      }
    }
  };

  const menuItemVariants = {
    hidden: { 
      opacity: 0, 
      x: -20,
      scale: 0.95
    },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: "easeOut"
      }
    }),
    hover: {
      scale: 1.02,
      x: 4,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    tap: {
      scale: 0.98,
      transition: {
        duration: 0.1
      }
    }
  };

  const submenuVariants = {
    hidden: { 
      height: 0, 
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    visible: {
      height: "auto",
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
        when: "beforeChildren",
        staggerChildren: 0.06
      }
    },
    exit: {
      height: 0,
      opacity: 0,
      transition: {
        duration: 0.25,
        ease: "easeInOut",
        when: "afterChildren"
      }
    }
  };

  const submenuItemVariants = {
    hidden: { 
      opacity: 0, 
      x: -12,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { 
        duration: 0.25,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      x: -8,
      transition: {
        duration: 0.2
      }
    },
    hover: {
      x: 6,
      backgroundColor: "rgba(99, 102, 241, 0.08)",
      transition: {
        duration: 0.15,
        ease: "easeOut"
      }
    },
    tap: {
      scale: 0.97,
      transition: {
        duration: 0.1
      }
    }
  };

  const chevronVariants = {
    open: { 
      rotate: 180,
      scale: 1.1,
      transition: { 
        duration: 0.3, 
        ease: "easeOut" 
      } 
    },
    closed: { 
      rotate: 0,
      scale: 1,
      transition: { 
        duration: 0.3, 
        ease: "easeOut" 
      } 
    }
  };

  // Hidden submenus (still functional)
  const hiddenSubMenus = [
    "Add Innovation",
    "Add Automation",
    "Register AI Enthusiast",
  ];

  return (
    <motion.aside
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-56 h-full top-14 fixed bg-white shadow-lg rounded-lg overflow-hidden"
    >
      <nav className="py-4">
        {menuItems.map((item, i) => {
          const hasSubmenu = Array.isArray(item.sub) && item.sub.length > 0;

          // If selected tab belongs to this submenu → open parent automatically
          const isSelectedParent = tabSelected === item.title;
          const hasSelectedChild = item?.sub?.includes(tabSelected);
          const isOpenParent =
            openMenu === item.title ||
            (hasSelectedChild && openMenu !== item.title);

          return (
            <motion.div
              key={i}
              className="px-2 py-1"
              custom={i}
              variants={menuItemVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Main Menu Item */}
              <motion.div
                className={`flex items-center justify-between p-1.5 cursor-pointer rounded-lg transition-all whitespace-nowrap
                  ${
                    hasSubmenu
                      ? isOpenParent
                        ? "bg-indigo-100 text-indigo-600 shadow-sm"
                        : hasSelectedChild
                        ? "bg-indigo-50 text-indigo-600 border-l-2 border-indigo-400"
                        : "hover:bg-gray-50 text-gray-500"
                      : isSelectedParent
                      ? "bg-indigo-100 text-indigo-700 shadow-sm border-l-2 border-indigo-400"
                      : "hover:bg-gray-50 text-gray-500"
                  }`}
                onClick={() => {
                  if (hasSubmenu) {
                    setOpenMenu(isOpenParent ? null : item.title);
                  } else {
                    setTabSelected(item.title);
                    setIsEdit(false);
                    setFormData({});
                  }
                }}
                variants={menuItemVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <span className="text-sm font-medium tracking-wide">
                  {item.title}
                </span>
                {hasSubmenu && (
                  <motion.div
                    variants={chevronVariants}
                    animate={isOpenParent ? "open" : "closed"}
                  >
                    <ChevronDown size={16} className="text-gray-500" />
                  </motion.div>
                )}
              </motion.div>

              {/* Submenu */}
              <AnimatePresence mode="wait">
                {hasSubmenu && isOpenParent && (
                  <motion.ul
                    className="mt-1 space-y-1 overflow-hidden pl-2"
                    variants={submenuVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    {item.sub
                      .filter((subItem) => !hiddenSubMenus.includes(subItem))
                      .map((subItem, j) => (
                        <motion.li
                          key={j}
                          onClick={() => {
                            setTabSelected(subItem);
                            setIsEdit(false);
                            setFormData({});
                          }}
                          className={`text-sm p-2 pl-3 rounded-md cursor-pointer transition-all border-l-2
                            ${
                              tabSelected === subItem
                                ? "bg-indigo-50 text-indigo-700 border-indigo-400 font-medium"
                                : "text-gray-500 hover:text-indigo-600 border-transparent"
                            }`}
                          variants={submenuItemVariants}
                          whileHover="hover"
                          whileTap="tap"
                          custom={j}
                        >
                          {user.designation === "Admin" ||
                          user.designation === "A2I group"
                            ? subItem
                            : subItem === "View Innovation"
                            ? null
                            : subItem}
                        </motion.li>
                      ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </nav>
    </motion.aside>
  );
};

export default Sidebar;