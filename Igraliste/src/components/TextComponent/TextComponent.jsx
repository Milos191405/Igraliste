import PropTypes from "prop-types";
import { WaveTop } from "../WaveDivider/WaveDivider";

function TextComponent({
  leftImage,
  rightImage,
  text,
  eyebrow = "",
  heading = "",
  surface = "teal",
}) {
  const leftSrc = typeof leftImage === "string" ? leftImage : leftImage?.src;
  const rightSrc = typeof rightImage === "string" ? rightImage : rightImage?.src;

  const isColored = surface !== "white";
  const waveColor = surface === "berry" ? "#FDF2F8" : "#ECFAF8";
  const bgClass =
    surface === "berry"
      ? "bg-berry-50"
      : surface === "teal"
      ? "bg-tealbrand-50"
      : "bg-white";
  const eyebrowClass =
    surface === "berry" ? "text-berry-500" : "text-tealbrand-600";

  return (
    <div className="w-full">
      {isColored && <WaveTop fill={waveColor} bg="#FFFFFF" />}
      <section className={`py-16 sm:py-24 ${bgClass}`}>
        <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14 xl:px-20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 xl:gap-14">
            {/* Left Illustration — blended cleanly into background */}
            <div className="w-48 sm:w-56 lg:w-[24%] xl:w-[25%] shrink-0 flex justify-center">
              <img
                src={leftSrc}
                alt="Ilustracija Igralište"
                className="w-full max-w-[320px] h-auto object-contain mix-blend-multiply"
              />
            </div>

            {/* Wide Center Text Content */}
            <div className="flex-1 max-w-3xl text-center space-y-5">
              {eyebrow && (
                <p
                  className={`${eyebrowClass} text-sm font-extrabold uppercase tracking-[0.18em]`}
                >
                  {eyebrow}
                </p>
              )}
              {heading && (
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink leading-tight">
                  {heading}
                </h2>
              )}
              <div className="space-y-4 text-ink-muted text-base sm:text-lg leading-7 sm:leading-8">
                {text.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Right Illustration — blended cleanly into background */}
            <div className="w-48 sm:w-56 lg:w-[24%] xl:w-[25%] shrink-0 flex justify-center">
              <img
                src={rightSrc}
                alt="Ilustracija Igralište"
                className="w-full max-w-[320px] h-auto object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>
      {isColored && <WaveTop fill="#FFFFFF" bg={waveColor} />}
    </div>
  );
}

TextComponent.propTypes = {
  leftImage: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
  rightImage: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
  text: PropTypes.arrayOf(PropTypes.string).isRequired,
  eyebrow: PropTypes.string,
  heading: PropTypes.string,
  surface: PropTypes.oneOf(["teal", "berry", "white"]),
};

export default TextComponent;
