import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Navbar } from "../components/Landing_page/Navbar";
import { Hero } from "../components/Landing_page/Hero";
import { Footer } from "../components/Landing_page/Footer";
import { TechMarquee } from "../components/router-head/Techmarquee";
import { Loyihalar } from "../components/Landing_page/Loyihalar";
import { SuperAuraCursor } from "../components/cursor";
export default component$(() => {
  return (
    <>
      <Navbar />
      <Hero />
      <TechMarquee />
      <Loyihalar />
      <SuperAuraCursor />
      <Footer />
    </>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
