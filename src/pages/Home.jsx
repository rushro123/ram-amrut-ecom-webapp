import Hero from "../components/Hero";
import Strip from "../components/Strip";
import Ingredient from "../components/Ingredient";
import Process from "../components/Process";
import Recipes from "../components/Recipes";
import Shop from "../components/Shop";
import Quality from "../components/Quality";
import Faq from "../components/Faq";

export default function Home({ onAdd }) {
  return (
    <main id="top">
      <Hero />
      <Strip />
      <Ingredient />
      <Process />
      <Recipes />
      <Shop onAdd={onAdd} />
      <Quality />
      <Faq />
    </main>
  );
}
