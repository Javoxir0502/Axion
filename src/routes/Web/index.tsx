import { component$ } from "@builder.io/qwik";
import { Navbar } from "~/components/Landing_page/Navbar";
import { SuperAuraCursor } from "~/components/cursor";
import { Hero } from "~/components/Web_comp/Hero";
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