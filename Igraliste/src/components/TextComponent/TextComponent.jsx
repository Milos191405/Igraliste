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
  const borderClass =
    surface === "berry" ? "border-berry-200/70" : "border-tealbrand-200/70";

  return (
    <div className="w-full">
      {isColored && <WaveTop fill={waveColor} bg="#FFFFFF" />}
      <section className={`py-16 sm:py-24 ${bgClass}`}>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
            {/* Left Illustration (wider & fuller) */}
            <div className="lg:col-span-3 flex justify-center">
              <div
                className={`bg-white rounded-3xl p-4 sm:p-5 shadow-sm border-2 ${borderClass} w-full max-w-[260px] lg:max-w-[300px]`}
              >
                <img
                  src={leftSrc}
                  alt="Ilustracija Igralište"
                  className="w-full h-auto object-contain rounded-2xl"
                />
              </div>
            </div>

            {/* Center Text Content */}
            <div className="lg:col-span-6 text-center lg:text-left space-y-5 px-1 sm:px-2">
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

            {/* Right Illustration (wider & fuller) */}
            <div className="lg:col-span-3 flex justify-center">
              <div
                className={`bg-white rounded-3xl p-4 sm:p-5 shadow-sm border-2 ${borderClass} w-full max-w-[260px] lg:max-w-[300px]`}
              >
                <img
                  src={rightSrc}
                  alt="Ilustracija Igralište"
                  className="w-full h-auto object-contain rounded-2xl"
                />
              </div>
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
