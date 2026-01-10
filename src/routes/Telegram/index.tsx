import { component$ } from "@builder.io/qwik";
import { Navbar } from "~/components/Landing_page/Navbar";
import { Hero } from "~/components/TelegramBot/HeroBot";
import { SuperAuraCursor } from "~/components/cursor";
import { Footer } from "~/components/Landing_page/Footer";

export default component$(() => {
    return (
        <>
        <Navbar/>
        <Hero />
        <SuperAuraCursor />
        <Footer/>
        
        
        </>
    );
});