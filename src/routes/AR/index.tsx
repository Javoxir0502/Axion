import { component$ } from "@builder.io/qwik";
import { SuperAuraCursor } from "~/components/cursor";
import { Navbar } from "~/components/Landing_page/Navbar";
import { Hero } from "~/components/ARcomp/Hero";
import { Footer } from "~/components/Landing_page/Footer";

export default component$(() => {
    return (
        <>
        <Navbar/>
        <SuperAuraCursor />
        <Hero/>
        <Footer/>
        
        </>
    );
});