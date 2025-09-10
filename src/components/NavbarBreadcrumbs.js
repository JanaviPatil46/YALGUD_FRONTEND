

// import React from 'react';
// import { styled } from '@mui/material/styles';
// import Typography from '@mui/material/Typography';
// import Breadcrumbs, { breadcrumbsClasses } from '@mui/material/Breadcrumbs';
// import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';
// import { Link, useLocation } from 'react-router-dom';

// const StyledBreadcrumbs = styled(Breadcrumbs)(({ theme }) => ({
//   margin: theme.spacing(1, 0),
//   [`& .${breadcrumbsClasses.separator}`]: {
//     color: (theme.vars || theme).palette.action.disabled,
//     margin: 1,
//   },
//   [`& .${breadcrumbsClasses.ol}`]: {
//     alignItems: 'center',
//   },
// }));

// // Mapping full and partial paths to display names
// const pathToName = {
//   insights: 'Insights',
//   analytics: 'Analytics',
//   clients: 'Clients',
//   accounts: 'Accounts',
//   contacts: 'Contacts',
//   jobs:'Jobs',
//   tasks:'Tasks',
//   pipelines:'Pipelines',
//   workflow: 'Workflow',
//   billing:'Billing',
//   templates:'Templates',
//   settings: 'Settings',
 
// };

// export default function NavbarBreadcrumbs() {
//   const location = useLocation();
//   const pathnames = location.pathname.split('/').filter((x) => x);

//   return (
//     <StyledBreadcrumbs
//       aria-label="breadcrumb"
//       separator={<NavigateNextRoundedIcon fontSize="small" />}
//     >
//       <Typography variant="body1" color="text.primary">
//       Home
//       </Typography>

//       {pathnames.length === 0 ? (
//         <Typography
//           variant="body1"
//           sx={{ color: 'text.primary', fontWeight: 600 }}
//         >
//           {pathToName['']}
//         </Typography>
//       ) : (
//         pathnames.map((value, index) => {
//           const to = `/${pathnames.slice(0, index + 1).join('/')}`;
//           const isLast = index === pathnames.length - 1;

//           return isLast ? (
//             <Typography
//               key={to}
//               variant="body1"
//               sx={{ color: 'text.primary', fontWeight: 600 }}
//             >
//               {pathToName[value] || value}
//             </Typography>
//           ) : (
//             <Link
//               key={to}
//               to={to}
//               style={{
//                 textDecoration: 'none',
//                 color: 'inherit',
//               }}
//             >
//               <Typography variant="body1">
//                 {pathToName[value] || value}
//               </Typography>
//             </Link>
//           );
//         })
//       )}
//     </StyledBreadcrumbs>
//   );
// }

import React from "react";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import Breadcrumbs, { breadcrumbsClasses } from "@mui/material/Breadcrumbs";
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext"; // import context

const StyledBreadcrumbs = styled(Breadcrumbs)(({ theme }) => ({
  margin: theme.spacing(1, 0),
  [`& .${breadcrumbsClasses.separator}`]: {
    color: (theme.vars || theme).palette.action.disabled,
    margin: 1,
  },
  [`& .${breadcrumbsClasses.ol}`]: {
    alignItems: "center",
  },
}));

// Labels in both languages
const pathToName = {
  en: {
    insights: "Dashboard",
    analytics: "Products",
    clients: "Orders",
    new: "New ",
    approved: "Approved",
   dispatch:"Dispatch",
   delivered:"Delivered",
    workflow: "Customers",
    billing: "Reports",

    settings: "Settings",
   home:"Home"
  },
  mr: {
    insights: "डॅशबोर्ड",
    analytics: "उत्पादने",
    clients: "ऑर्डर्स",
    new: "नवीन ऑर्डर्स",
    approved: "मंजूर ऑर्डर्स",
    dispatch:"डिस्पॅच ऑर्डर्स",
   delivered:"वितरित ऑर्डर्स",
   
    workflow: "ग्राहक",
    billing: "अहवाल",
   
    settings: "सेटिंग्ज",
    home: "मुख्यपृष्ठ",
  },
};

export default function NavbarBreadcrumbs() {
  const location = useLocation();
  const { language } = useLanguage();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <StyledBreadcrumbs
      aria-label="breadcrumb"
      separator={<NavigateNextRoundedIcon fontSize="small" />}
    >
      <Typography variant="body1" color="text.primary">
        {pathToName[language].home}
      </Typography>

      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;

        return isLast ? (
          <Typography
            key={to}
            variant="body1"
            sx={{ color: "text.primary", fontWeight: 600 }}
          >
            {pathToName[language][value] || value}
          </Typography>
        ) : (
          <Link
            key={to}
            to={to}
            style={{
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <Typography variant="body1">
              {pathToName[language][value] || value}
            </Typography>
          </Link>
        );
      })}
    </StyledBreadcrumbs>
  );
}

