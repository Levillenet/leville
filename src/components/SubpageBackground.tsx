const SubpageBackground = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse 80% 45% at 30% 0%, hsl(160 60% 45% / 0.11) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 75% 0%, hsl(200 70% 50% / 0.09) 0%, transparent 70%)",
      }}
    />
  </div>
);

export default SubpageBackground;
