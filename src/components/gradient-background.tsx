const GradientBackground = () => {
  return (
    <div
      className="absolute inset-0 -z-10"
      style={{
        background: `linear-gradient(270deg, #f072a4, #d33998, #8a2be2, #4169e1, #ffd700, #ede2f7)`,
        backgroundSize: '1200% 1200%',
        animation: 'gradient-pan 25s ease infinite',
      }}
    />
  );
};

export default GradientBackground;
