const credits = [
  "Frontiers", "Crimson", "Dr Kesh Show", "Phoenix Fury", "Tarella",
  "One Chance", "Ojuri", "Baby Farm", "Kasanova", "Lasgidi Vice",
  "Wire Wire", "Jollof With Me", "Highlight With IK", "Lasgidi Cops", "In Iredu",
  "King Invincible", "Black Harvest", "A Night in 2005", "Raging Day", "Blood Sister 2",
  "Music Buzz", "Ebuka Turns Up Africa", "Chief Daddy 1", "Oloture 1 & 2", "Blue Flames",
  "About a Soldier", "Funmilayo Ransome-Kuti", "Oga John", "Man of God", "Collision Course",
  "Learning Curve", "IK Talks", "Raised Apart", "Battle on Buka Street", "Riona",
  "Blood and Rage", "Living Funeral", "Unscripted", "Inspector K 1 & 2", "GTBank Market Hub",
  "Dry", "Bi-Curiosity", "Nancy Isime Show", "House of Ga'a", "Unbroken",
  "Walking With Shadow", "Closed", "Ajoche", "Light in the Dark", "Date Night", "Comedy Nite",
];

const SelectedCredits = () => {
  return (
    <section className="bg-ink py-24 md:py-32">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-widest2 text-ember">
          Selected Credits
        </span>
      </div>

      <div className="mt-10 space-y-2 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...credits, ...credits].map((title, index) => (
            <span
              key={`row1-${index}`}
              className="font-display text-3xl md:text-5xl text-paper/25 hover:text-paper transition-colors duration-300 mx-6"
            >
              {title}
            </span>
          ))}
        </div>
        <div
          className="flex w-max animate-marquee whitespace-nowrap"
          style={{ animationDirection: "reverse", animationDuration: "75s" }}
        >
          {[...credits].reverse().concat([...credits].reverse()).map((title, index) => (
            <span
              key={`row2-${index}`}
              className="font-display italic text-3xl md:text-5xl text-paper/25 hover:text-paper transition-colors duration-300 mx-6"
            >
              {title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedCredits;
