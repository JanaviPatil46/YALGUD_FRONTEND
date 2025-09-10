import * as React from "react";
import Stack from "@mui/material/Stack";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import CustomDatePicker from "./CustomDatePicker";
import NavbarBreadcrumbs from "./NavbarBreadcrumbs";
import MenuButton from "./MenuButton";
import ColorModeIconDropdown from "../shared-theme/ColorModeIconDropdown";
import AddIcon from "@mui/icons-material/Add";
import Search from "./Search";
import SecondSidebar from "./SecondSidebar";
import ThirdSidebar from "./ThirdSidebar";
import { Button } from "@mui/material";
import { useLanguage } from "../context/LanguageContext";
export default function Header() {
  const [openNewDrawer, setOpenNewDrawer] = React.useState(false);

  const [activeMenuItem, setActiveMenuItem] = React.useState(null);
 const { language, toggleLanguage } = useLanguage(); // 🔥 use context
  const toggleNewDrawer = (open) => () => {
    setOpenNewDrawer(open);
    if (!open) setActiveMenuItem(null); // Reset on close
  };

  const handleMenuItemClick = (itemText) => {
    setActiveMenuItem(itemText); // Set current menu item
  };

  return (
    <Stack
      direction="row"
      sx={{
        display: { xs: "none", md: "flex" },
        width: "100%",
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "space-between",
        maxWidth: { sm: "100%", md: "1700px" },
        pt: 1.5,
      }}
      spacing={2}
    >
      <NavbarBreadcrumbs />

      <Stack direction="row" sx={{ gap: 1 }}>
        <MenuButton aria-label="menu" onClick={toggleNewDrawer(true)}>
          <AddIcon />
        </MenuButton>
        <SecondSidebar
          open={openNewDrawer}
          toggleDrawer={toggleNewDrawer}
          onMenuItemClick={handleMenuItemClick}
        />

        <ThirdSidebar
          open={!!activeMenuItem}
          toggleDrawer={() => setActiveMenuItem(null)}
          title={activeMenuItem}
        />

        <Search />
        <CustomDatePicker />
        <MenuButton showBadge aria-label="Open notifications">
          <NotificationsRoundedIcon />
        </MenuButton>
          <Button
          variant="outlined"
          size="small"
          onClick={toggleLanguage}
          sx={{ textTransform: "none" }}
        >
          {language === "en" ? "English" : "मराठी"}
        </Button>
        <ColorModeIconDropdown />
      </Stack>
    </Stack>
  );
}
