const CircularText = ({
  text = "- CONTACT ME - CONTACT ME",
  radius = 46,
  fontSize = 13,
  rotate = true,
}) => {
  const size = radius * 2 + 20; // extra padding
  // const size = radius * 2 + 20;
  const center = size / 2;
  return (
    <svg
      key={size}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        overflow: "visible",
        animation: rotate ? "spin 10s linear infinite" : "none",
      }}
    >
      <defs>
        <path
          id="circlePath"
          d={`
            M ${center}, ${center}
            m -${radius}, 0
            a ${radius},${radius} 0 1,1 ${radius * 2},0
            a ${radius},${radius} 0 1,1 -${radius * 2},0
          `}
        />
      </defs>

      <text
        fill="white"
        fontSize={fontSize}
        letterSpacing="4"
        textAnchor="middle"
      >
        <textPath href="#circlePath" startOffset="50%">
          {text}
        </textPath>
      </text>
    </svg>
  );
};

export default CircularText;
