import React, { useState, useContext } from "react";
import { getCookie, removeCookie, setCookie } from "../utils/helperFunctions";

const UserContext = React.createContext();

let initialState = {
  emp_id: "",
  emp_name: "",
  designation: "",
  group_head_id: "",
  group_head_name: "",
};

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(getCookie("user") || initialState);
  const [reason, setReason] = useState("");

  const getMenuItems = (designation) => {
    return [
      {
        title: "Create Type",
      },
      {
        title: "Innovation",
        sub:
          designation === "Admin" || designation === "A2I group"
            ? ["Add Innovation", "View Innovation", "My Innovation"]
            : ["Add Innovation", "My Innovation"],
      },
      {
        title: "Request Automation/AI",
        sub:
          designation === "Admin" || designation === "A2I group"
            ? ["Add Automation", "View Automation", "My Requests"]
            : ["Add Automation", "My Requests"],
      },
      {
        title: "Empanel AI Enthusiast",
        sub:
          designation === "Admin" || designation === "A2I group"
            ? [
                "Register AI Enthusiast",
                "AI Enthusiast Directory",
                "My Registration",
              ]
            : ["Register AI Enthusiast", "My Registration"],
      },
      ...(designation === "Admin" || designation === "A2I group"
        ? [
            {
              title: "All Content Export",
            },
          ]
        : []),
    ];
  };

  const menuItems = getMenuItems(user.designation);

  const [tabSelected, setTabSelected] = useState(
    sessionStorage.getItem("tabSelected") || "Create Type"
  );

  const [openMenu, setOpenMenu] = useState(() => {
    const storedTab = sessionStorage.getItem("tabSelected") || "Create Type";

    const menuWithSub = menuItems.find((item) => item.sub?.includes(storedTab));
    if (menuWithSub) return menuWithSub.title;

    const directMenu = menuItems.find((item) => item.title === storedTab);
    if (directMenu) return directMenu.title;

    return null;
  });

  const updateLoggedIndUser = ({ name, value }) => {
    const updatedUser = { ...user, [name]: value };
    setUser(updatedUser);
    setCookie("user", JSON.stringify(updatedUser));
  };

  function userLogin(user) {
    setUser(user);
    setCookie("user", JSON.stringify(user));
  }

  function userLogout() {
    setUser(initialState);
    setTabSelected("Create Type");
    setOpenMenu("Create Type");
    removeCookie("user");
  }

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        updateLoggedIndUser,
        userLogin,
        userLogout,
        tabSelected,
        setTabSelected,
        openMenu,
        setOpenMenu,
        menuItems,
        reason,
        setReason,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useGlobalContext = () => {
  return useContext(UserContext);
};

export { UserContextProvider };
