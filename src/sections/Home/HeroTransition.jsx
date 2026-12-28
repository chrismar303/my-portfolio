import './HeroTransition.css';

const HeroTransition = () => {
    return (
        <div
            className="hero-transition relative h-14 lg:h-24
                overflow-hidden pointer-events-none"
            aria-hidden="true"
        >
            <div className="hero-transition-accent" />
            <div className="hero-transition-layer" />
        </div>
    )
}

export default HeroTransition;