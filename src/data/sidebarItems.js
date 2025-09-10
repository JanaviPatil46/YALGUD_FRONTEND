

// export const sidebarItems = {
//   en: [
//     { text: "Dashboard", icon: "HomeRounded", path: "/insights" },
//     { text: "Products", icon: "AnalyticsRounded", path: "/analytics" },
//     {
//       text: "Orders",
//       icon: "PeopleRounded",
//       path: "/clients",
//       children: [
//         { text: "New Orders", icon: "FiberManualRecord", path: "/accounts" },
//         { text: "Approved", icon: "FiberManualRecord", path: "/contacts" },
//       ],
//     },
//     {
//       text: "Customers",
//       icon: "LayersOutlined",
//       path: "/workflow",
//     },
//     {
//       text: "Reports",
//       icon: "PaymentsOutlined",
//       path: "/billing",
//     },

//     { text: "Settings", icon: "SettingsRounded", path: "/settings" },
//   ],
//   mr: [
//     { text: "डॅशबोर्ड", icon: "HomeRounded", path: "/insights" },
//     { text: "उत्पादने", icon: "AnalyticsRounded", path: "/analytics" },
//     {
//       text: "ऑर्डर्स",
//       icon: "PeopleRounded",
//       path: "/clients",
//       children: [
//         { text: "नवीन ऑर्डर्स", icon: "FiberManualRecord", path: "/accounts" },
//         { text: "मंजूर ऑर्डर्स", icon: "FiberManualRecord", path: "/contacts" },
//       ],
//     },
//     {
//       text: "ग्राहक",
//       icon: "LayersOutlined",
//       path: "/workflow",
//     },
//     {
//       text: "अहवाल",
//       icon: "PaymentsOutlined",
//       path: "/billing",
//     },

//     { text: "सेटिंग्ज", icon: "SettingsRounded", path: "/settings" },
//   ],
// };

export const sidebarItems = {
  en: [
    { label: "Dashboard", icon: "HomeRounded", path: "/insights" },
    { label: "Products", icon: "AnalyticsRounded", path: "/analytics" },
    {
      label: "Orders",
      icon: "PeopleRounded",
      path: "/clients",
      children: [
        { label: "New Orders", icon: "FiberManualRecord", path: "/new" },
        { label: "Approved Orders", icon: "FiberManualRecord", path: "/approved" },
         { label: "Dispatch Orders", icon: "FiberManualRecord", path: "/dispatch" },
        { label: "Delivered Orders", icon: "FiberManualRecord", path: "/delivered" },
      ],
    },
    { label: "Customers", icon: "LayersOutlined", path: "/customers" },
    { label: "Reports", icon: "PaymentsOutlined", path: "/billing" },
    { label: "Settings", icon: "SettingsRounded", path: "/settings" },
  ],
  mr: [
    { label: "डॅशबोर्ड", icon: "HomeRounded", path: "/insights" },
    { label: "उत्पादने", icon: "AnalyticsRounded", path: "/analytics" },
    {
      label: "ऑर्डर्स",
      icon: "PeopleRounded",
      path: "/clients",
      children: [
        { label: "नवीन ऑर्डर्स", icon: "FiberManualRecord", path: "/new" },
        { label: "मंजूर ऑर्डर्स", icon: "FiberManualRecord", path: "/approved" },
         { label: "डिस्पॅच ऑर्डर्स", icon: "FiberManualRecord", path: "/dispatch" },
        { label: "डिलिव्हर ऑर्डर्स", icon: "FiberManualRecord", path: "/delivered" },
      ],
    },
    { label: "ग्राहक", icon: "LayersOutlined", path: "/customers" },
    { label: "अहवाल", icon: "PaymentsOutlined", path: "/billing" },
    { label: "सेटिंग्ज", icon: "SettingsRounded", path: "/settings" },
  ],
};
