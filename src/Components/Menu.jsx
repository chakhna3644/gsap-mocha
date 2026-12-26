"use client";

import { useRef, useState } from "react";
import { sliderLists } from "../Constants";

const Menu = () => {
  const contentRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalCocktails = sliderLists.length;

  const goToSlide = (index) => {
    const newIndex = (index + totalCocktails) % totalCocktails;
    setCurrentIndex(newIndex);
  };

  const getCocktailAt = (indexOffset) => {
    return sliderLists[
      (currentIndex + indexOffset + totalCocktails) % totalCocktails
    ];
  };

  const currentCocktail = getCocktailAt(0);
  const prevCocktail = getCocktailAt(-1);
  const nextCocktail = getCocktailAt(1);

  return (
    <section id="menu" aria-labelledby="menu-heading">
      <img src="/images/slider-left-leaf.png" alt="" id="m-left-leaf" />

      <img src="/images/slider-right-leaf.png" alt="" id="m-right-leaf" />

      <h2 id="menu-heading" className="sr-only">
        Cocktail Menu
      </h2>

      {/* Cocktail navigation */}
      <nav className="cocktail-tabs" aria-label="Cocktail Navigation">
        {sliderLists.map((cocktail, index) => {
          const isActive = index === currentIndex;

          return (
            <button
              key={cocktail.id}
              type="button"
              className={isActive ? "active" : ""}
              onClick={() => goToSlide(index)}
              aria-pressed={isActive}
            >
              {cocktail.name}
            </button>
          );
        })}
      </nav>

      {/* Main content */}
      <div className="content">
        {/* Previous and next cocktails */}
        <div className="arrows">
          <button
            type="button"
            className="prev"
            onClick={() => goToSlide(currentIndex - 1)}
            aria-label={`Previous cocktail: ${prevCocktail.name}`}
          >
            <span>{prevCocktail.name}</span>
            <img src="/images/right-arrow.png" alt="" />
          </button>

          <button
            type="button"
            className="next"
            onClick={() => goToSlide(currentIndex + 1)}
            aria-label={`Next cocktail: ${nextCocktail.name}`}
          >
            <span>{nextCocktail.name}</span>
            <img src="/images/left-arrow.png" alt="" />
          </button>
        </div>

        {/* Current cocktail image */}
        <div className="cocktail">
          <img src={currentCocktail.image} alt={currentCocktail.name} />
        </div>

        {/* Recipe and description */}
        <div className="recipe">
          <div ref={contentRef} className="info">
            <p>Recipe for:</p>
            <h3 id="title">{currentCocktail.name}</h3>
          </div>

          <div className="details">
            <h2>{currentCocktail.title}</h2>
            <p>{currentCocktail.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
