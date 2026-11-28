export const SectionWrapper = (Component: React.ComponentType, idName: string) => {
    return function HOC() {
        return (
            <section className="max-w-7xl mx-auto relative z-0 px-6 lg:px-8">
                <span className="hash-span" id={idName}>&nbsp;</span>
                <div className="py-6 sm:py-8 md:py-10">
                    <Component />
                </div>
            </section>
        );
    };
};
