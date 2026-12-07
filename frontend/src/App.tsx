import { useState } from "react";
import type { ReactElement } from "react";
import BackLink from "./components/BackLink";
import BlogLayout from "./components/BlogLayout";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import JourneyPage from "./pages/JourneyPage";
import PostPage from "./pages/PostPage";
import { useBlogNavigation } from "./store/useBlogNavigation";
import type { Filter } from "./types/journal";

export default function App() {
  const { route, main } = useBlogNavigation();
  const [filter, setFilter] = useState<Filter>("All Posts");

  let page: ReactElement;
  switch (route.kind) {
    case "home":
      page = <JourneyPage filter={filter} setFilter={setFilter} />;
      break;
    case "about":
      page = <AboutPage />;
      break;
    case "contact":
      page = <ContactPage />;
      break;
    case "post":
      page = <PostPage entry={route.entry} />;
      break;
    case "not-found":
      page = (
        <section className="wrap info-page">
          <BackLink />
          <h1>
            {route.title}
            <span>.</span>
          </h1>
        </section>
      );
      break;
  }

  return (
    <BlogLayout active={route.activePage} main={main}>
      {page}
    </BlogLayout>
  );
}
