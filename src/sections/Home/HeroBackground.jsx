import './HeroBackground.css';

const HeroBackground = () => {
    return (
        <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
        >
            <div className="hero-glow" />
            <div className="hero-particles" />
        </div>
    )
}

export default HeroBackground;