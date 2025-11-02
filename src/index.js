import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render();

export { default as Layout } from "./Layout/layout1.js";
export { default as RecentActivity } from "./components/dashboard/RecentActivity.js";
export { default as QuickStats  } from "./components/dashboard/QuickStats.js  ";
export { default as MentorCard } from "./components/Mentorship/MentorCard.js";
export { default as MentorshipFilters } from "./components/Mentorship/MentorshipFilters.js";
export { default as RequestMentorModal } from "./components/Mentorship/RequestMentorModal.js";
