import React from "react";
import { Layout, RecentActivity, MentorCard, MentorshipFilters, RequestMentorModal } from "./index";

function App() {
  return (
    <Layout>
      <RecentActivity />
      <MentorCard />
      <MentorshipFilters />
      <RequestMentorModal />
    </Layout>
  );
}

export default App;
