"use client";

import { Project } from "./projects";

interface Props {
  project: Project;
  index: number;
  active: boolean;
  onClick?: () => void;
}

export default function WaterfallCard({
  project,
  index,
  active,
  onClick,
}: Props) {
  return (
    <div
      onClick={onClick}
      className="group absolute cursor-grab active:cursor-grabbing select-none transition-all duration-300"
      style={{
        width: "760px",
        height: "470px",

        left: `${index * 24}px`,
        top: `${index * 18}px`,

        transform: `
          rotate(${project.rotation}deg)
          scale(${active ? 1 : 0.985})
        `,

        zIndex: 100 - index,

        transition:
          "transform .45s cubic-bezier(.2,.9,.2,1), box-shadow .35s",

        filter: active ? "none" : "brightness(.98)",
      }}
    >
      {/* PAPER */}

      <div
        style={{
          width: "100%",
          height: "100%",
          background: project.bg,

          borderRadius: "12px",

          boxShadow: active
            ? "0px 20px 50px rgba(0,0,0,.18)"
            : "0px 10px 25px rgba(0,0,0,.08)",

          overflow: "hidden",

          position: "relative",

          border: "1px solid rgba(0,0,0,.04)",
        }}
      >
        {/* paper texture */}

        <div
          style={{
            position: "absolute",
            inset: 0,

            backgroundImage:
              "radial-gradient(rgba(0,0,0,.02) 1px, transparent 1px)",

            backgroundSize: "10px 10px",

            opacity: .4,

            pointerEvents: "none",
          }}
        />

        {/* tape */}

        {project.tape && (
          <img
            src={project.tape}
            alt=""
            draggable={false}
            style={{
              position: "absolute",

              top: "-8px",

              left: "36px",

              width: "130px",

              zIndex: 5,

              pointerEvents: "none",

              transform: "rotate(-4deg)",
            }}
          />
        )}

        {/* tag */}

        {project.tag && (
          <div
            style={{
              position: "absolute",

              top: "24px",

              right: "28px",

              padding: "6px 14px",

              background: "#F8BACD",

              borderRadius: "999px",

              fontSize: "13px",

              letterSpacing: "2px",

              textTransform: "uppercase",

              color: "#6D0808",

              fontWeight: 600,

              zIndex: 4,
            }}
          >
            {project.tag}
          </div>
        )}

        {/* image */}

        <div
          style={{
            padding: "28px",
            paddingBottom: "18px",
          }}
        >
          <div
            style={{
              width: "100%",

              height: "275px",

              overflow: "hidden",

              borderRadius: "8px",

              background: "#ddd",
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              draggable={false}
              style={{
                width: "100%",

                height: "100%",

                objectFit: "cover",

                transition: ".5s",

                transform: active
                  ? "scale(1)"
                  : "scale(.97)",
              }}
              className="group-hover:scale-105"
            />
          </div>
        </div>

        {/* bottom */}

        <div
          style={{
            padding: "0px 28px",

            display: "flex",

            justifyContent: "space-between",

            alignItems: "flex-end",
          }}
        >
          <div>
            <p
              className="font-hedvig-letters-serif"
              style={{
                fontSize: "38px",

                color: "#82656E",

                lineHeight: 1,
              }}
            >
              {project.title}
            </p>

            <p
              style={{
                marginTop: "10px",

                color: "#8D8D8D",

                letterSpacing: "1px",

                fontSize: "17px",
              }}
            >
              {project.subtitle}
            </p>
          </div>

          <div
            style={{
              color: "#ED80A1",

              fontWeight: 600,

              fontSize: "18px",

              transition: ".3s",
            }}
          >
            view →
          </div>
        </div>

        {/* pull hint */}

        {active && (
          <div
            style={{
              position: "absolute",

              right: "18px",

              top: "50%",

              transform: "translateY(-50%) rotate(-90deg)",

              color: "#82656E",

              letterSpacing: "3px",

              fontSize: "12px",

              opacity: .45,
            }}
          >
            PULL →
          </div>
        )}
      </div>
    </div>
  );
}