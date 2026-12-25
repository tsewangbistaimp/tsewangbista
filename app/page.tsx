// export { default } from "./_portfolio/portfolio-home";


export default function Home() {
  return (
    <main
      style={{
        alignItems: "center",
        background: "#000",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        fontFamily: "system-ui, sans-serif",
        gap: "12px",
        justifyContent: "center",
        minHeight: "100svh",
        textAlign: "center",
      }}
    >
      <span style={{ fontSize: "clamp(2.5rem, 10vw, 5rem)", fontWeight: 600 }}>hi</span>
      <span style={{ fontSize: "clamp(4rem, 18vw, 9rem)", lineHeight: 1 }} role="img" aria-label="cool boy">
        😎
      </span>
    </main>
  );
}
