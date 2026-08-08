import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

const PIN_POSITIONS = [6, 14, 22];

function Pin({
  style,
}: {
  style: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: "absolute",
        background: "#34e5a8",
        ...style,
      }}
    />
  );
}

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#050b12",
        }}
      >
        {PIN_POSITIONS.map((p) => (
          <Pin key={`t-${p}`} style={{ left: p, top: 0, width: 2, height: 4 }} />
        ))}
        {PIN_POSITIONS.map((p) => (
          <Pin key={`b-${p}`} style={{ left: p, bottom: 0, width: 2, height: 4 }} />
        ))}
        {PIN_POSITIONS.map((p) => (
          <Pin key={`l-${p}`} style={{ top: p, left: 0, width: 4, height: 2 }} />
        ))}
        {PIN_POSITIONS.map((p) => (
          <Pin key={`r-${p}`} style={{ top: p, right: 0, width: 4, height: 2 }} />
        ))}

        <div
          style={{
            position: "absolute",
            left: 6,
            top: 6,
            width: 20,
            height: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#08150f",
            border: "2px solid #34e5a8",
            borderRadius: 3,
            boxShadow: "0 0 6px rgba(52,229,168,0.85)",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              background: "#34e5a8",
              borderRadius: 1,
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
