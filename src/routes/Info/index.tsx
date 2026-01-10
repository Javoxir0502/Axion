import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Navbar } from "~/components/Landing_page/Navbar";
import { CreatorsMarquee } from "~/components/Creators/Marquee4434";
import { EarthExamples } from "~/components/Creators/Examples";
import { SpaceExamples } from "~/components/Creators/SpaceExample";
import { SuperAuraCursor } from "~/components/cursor";
import { Footer } from "~/components/Landing_page/Footer";
export default component$(() => {
    return (
        <>
            <Navbar />
            <CreatorsMarquee />
            <EarthExamples />
            <SpaceExamples />
            <SuperAuraCursor />
            <Footer/>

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
