"use client";

import { useState } from "react";
import { gsap } from "gsap";

import WaterfallCard from "./WaterfallCard";
import { projects, Project } from "./projects";

export default function HorizontalWaterfall() {

  const [cards, setCards] = useState<Project[]>(projects);

  const [animating, setAnimating] = useState(false);

  const nextCard = () => {

    if (animating) return;

    setAnimating(true);

    const topCard = document.getElementById("waterfall-card-0");

    if (!topCard) return;

    gsap.to(topCard, {

      x: -220,

      rotation: -18,

      scale: .95,

      duration: .45,

      ease: "power2.out",

      boxShadow: "0px 40px 60px rgba(0,0,0,.22)",

      onComplete: () => {

        const newCards = [...cards];

        const first = newCards.shift();

        if (first) {

          newCards.push(first);

        }

        setCards(newCards);

        gsap.set(topCard, {

          x: 0,

          rotation: 0,

          scale: 1

        });

        setAnimating(false);

      }

    });

  };

  return (

    <div

      style={{

        position: "absolute",

        left: "240px",

        top: "220px",

        width: "900px",

        height: "560px",

        perspective: "2000px",

      }}

    >

      {/* heading */}

      <div

        style={{

          position: "absolute",

          left: 0,

          top: -70,

          color: "#82656E",

          letterSpacing: "4px",

          fontSize: "15px",

          opacity: .6,

        }}

      >

        SELECTED WORKS

      </div>

      {/* stack */}

      <div

        style={{

          position: "relative",

          width: "800px",

          height: "500px",

        }}

      >

        {cards

          .slice()

          .reverse()

          .map((project, reverseIndex) => {

            const index = cards.length - reverseIndex - 1;

            return (

              <div

                key={project.id}

                id={`waterfall-card-${index}`}

                style={{

                  position: "absolute",

                  left: `${index * 22}px`,

                  top: `${index * 14}px`,

                  transition:

                    "left .45s ease, top .45s ease",

                }}

              >

                <WaterfallCard

                  project={project}

                  index={0}

                  active={index === 0}

                  onClick={() => {

                    if (index === 0) {

                      window.open(project.link);

                    }

                  }}

                />

              </div>

            );

          })}

      </div>

      {/* pull button */}

      <div

        onClick={nextCard}

        style={{

          position: "absolute",

          right: "-40px",

          top: "180px",

          width: "110px",

          height: "110px",

          borderRadius: "100%",

          background: "#F8BACD",

          display: "flex",

          alignItems: "center",

          justifyContent: "center",

          cursor: "pointer",

          boxShadow: "0px 12px 30px rgba(0,0,0,.12)",

          userSelect: "none",

          transition: ".3s",

          transform: "rotate(-8deg)"

        }}

      >

        <div

          style={{

            textAlign: "center",

            color: "#6D0808",

            fontSize: "14px",

            letterSpacing: "2px",

            fontWeight: 600,

          }}

        >

          PULL

          <br />

          →

        </div>

      </div>

      {/* handwritten note */}

      <div

        className="font-caramel"

        style={{

          position: "absolute",

          left: "-40px",

          bottom: "-20px",

          fontSize: "54px",

          color: "#ED80A1",

          transform: "rotate(-6deg)",

        }}

      >

        my favourites

      </div>

    </div>

  );

}