export function Vignette() {
    // Plain alpha gradient. The old `mix-blend-mode: multiply` forced the
    // compositor to blend this full-screen layer with everything beneath it on
    // every frame, for a result that is identical on a near-black page.
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-[2]"
            style={{ background: 'radial-gradient(ellipse at center, transparent 0%, transparent 45%, rgba(0,0,0,0.35) 80%, rgba(0,0,0,0.6) 100%)' }}
        />
    );
}
