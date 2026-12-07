export const SectionHeader = ({ eyebrow, title, accent, description, align = "center", as = "h2" }) => {
  const Heading = as;
  const centered = align === "center";
  return (
    <div className={`max-w-3xl mb-12 ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
          {eyebrow}
        </span>
      )}
      <Heading className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
        {title}
        {accent && (
          <span className="font-serif italic font-normal text-white"> {accent}</span>
        )}
      </Heading>
      {description && (
        <p className="text-muted-foreground animate-fade-in animation-delay-200">{description}</p>
      )}
    </div>
  );
};
