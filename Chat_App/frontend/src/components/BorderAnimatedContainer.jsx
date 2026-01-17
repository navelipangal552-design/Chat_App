// How to make animated gradient border 👇
// https://cruip-tutorials.vercel.app/animated-gradient-border/
function BorderAnimatedContainer({ children }) {
  return (
    <div className="w-full h-full 
    [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,
conic-gradient(from_var(--border-angle),
theme(colors.purple.500)_80%,theme(colors.fuchsia.400)_86%,theme(colors.pink.400)_90%,theme(colors.fuchsia.500)_94%,theme(colors.slate.600/.48))_border-box]
 rounded-2xl border border-transparent animate-border  flex overflow-hidden">
      {children}
    </div>
  );
}
export default BorderAnimatedContainer;