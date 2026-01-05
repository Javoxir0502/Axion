import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Navbar } from "../components/Landing_page/Navbar";
import { Hero } from "../components/Landing_page/Hero";
import { Footer } from "../components/Landing_page/Footer";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { TechMarquee } from "../components/Landing_page/Techmarquee";
import { Loyihalar } from "../components/Landing_page/Loyihalar";
export default component$(() => {
  return (
    <>
      <Navbar />
      <Hero />
      <TechMarquee />
      <Loyihalar />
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
