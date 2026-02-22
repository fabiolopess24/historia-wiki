export type Article = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  period: string;
  date: string;
  readTime: number;
  image?: string;
  tags: string[];
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  color: string;
};

export const categories: Category[] = [
  {
    slug: "ancient",
    name: "Ancient History",
    description: "Civilizations and events from the earliest human societies to the fall of the Western Roman Empire (476 AD).",
    color: "amber",
  },
  {
    slug: "medieval",
    name: "Medieval History",
    description: "The Middle Ages, from the fall of Rome to the beginning of the Renaissance (476–1500 AD).",
    color: "green",
  },
  {
    slug: "modern",
    name: "Modern History",
    description: "From the Renaissance and Age of Exploration to the 19th century.",
    color: "blue",
  },
  {
    slug: "contemporary",
    name: "Contemporary History",
    description: "Events and developments from the 20th century to the present day.",
    color: "red",
  },
  {
    slug: "civilizations",
    name: "Civilizations",
    description: "In-depth looks at the great civilizations that shaped human history.",
    color: "purple",
  },
];

export const articles: Article[] = [
  {
    slug: "ancient-egypt",
    title: "Ancient Egypt: The Land of the Pharaohs",
    summary:
      "Ancient Egypt was one of the world's earliest and longest-lasting civilizations, flourishing along the Nile River for over 3,000 years.",
    content: `
## Overview

Ancient Egypt was a civilization in northeastern Africa, concentrated along the lower reaches of the Nile River. It is one of the world's earliest and longest-lasting civilizations, flourishing for over 3,000 years — from around 3100 BC to 30 BC.

## The Nile: Lifeline of Civilization

The Nile River was the foundation of Egyptian civilization. Its annual floods deposited rich silt along the riverbanks, creating fertile land in an otherwise arid desert. This predictable flooding allowed Egyptians to develop agriculture, which in turn supported a complex society.

The Egyptians divided their land into **Kemet** (the Black Land — fertile soil near the Nile) and **Deshret** (the Red Land — the barren desert). This duality shaped their worldview and religion.

## The Pharaohs

The pharaoh was the supreme ruler of Egypt, considered both a god and a king. The pharaoh was believed to be the earthly embodiment of Horus, the falcon god, and upon death became Osiris, god of the underworld.

Some of the most famous pharaohs include:

- **Narmer (c. 3100 BC)** — traditionally credited with unifying Upper and Lower Egypt
- **Khufu (c. 2589–2566 BC)** — builder of the Great Pyramid of Giza
- **Hatshepsut (c. 1507–1458 BC)** — one of Egypt's most successful female pharaohs
- **Ramesses II (c. 1279–1213 BC)** — known as Ramesses the Great, one of Egypt's most celebrated rulers
- **Cleopatra VII (51–30 BC)** — the last active ruler of the Ptolemaic Kingdom

## The Pyramids

The pyramids are perhaps the most iconic symbols of ancient Egypt. Built as tombs for pharaohs and their consorts, they were designed to protect the body and possessions of the deceased for eternity.

The **Great Pyramid of Giza**, built for Pharaoh Khufu, is the oldest of the Seven Wonders of the Ancient World and the only one still largely intact. It was constructed using approximately 2.3 million stone blocks, each weighing an average of 2.5 to 15 tons.

## Religion and the Afterlife

Religion permeated every aspect of Egyptian life. The Egyptians believed in a complex pantheon of gods and goddesses, each representing natural forces or aspects of human experience.

Central to Egyptian religion was the belief in the **afterlife**. Egyptians believed that after death, the soul (ka) would journey to the underworld, where it would be judged by Osiris. If found worthy, the soul would live eternally in the Field of Reeds — a paradise mirroring Egypt itself.

This belief drove the practice of **mummification** — the preservation of the body so the soul could return to it.

## Writing: Hieroglyphics

The Egyptians developed one of the world's earliest writing systems: **hieroglyphics**. This system used pictorial symbols to represent sounds, words, and ideas. It was used for religious texts, royal decrees, and monumental inscriptions.

The **Rosetta Stone**, discovered in 1799, was key to deciphering hieroglyphics. It contained the same text in three scripts: hieroglyphics, Demotic, and Greek, allowing scholars to finally decode the ancient language.

## Legacy

Ancient Egypt's influence on world civilization is immeasurable. Its art, architecture, religion, and governance influenced the Greeks, Romans, and countless subsequent cultures. Today, Egypt's monuments continue to inspire wonder and attract millions of visitors each year.
    `,
    category: "ancient",
    period: "3100 BC – 30 BC",
    date: "2024-01-15",
    readTime: 8,
    tags: ["Egypt", "Pharaohs", "Pyramids", "Nile", "Hieroglyphics"],
  },
  {
    slug: "roman-empire",
    title: "The Roman Empire: Masters of the Ancient World",
    summary:
      "At its height, the Roman Empire controlled territory stretching from Britain to Mesopotamia, leaving an indelible mark on Western civilization.",
    content: `
## Overview

The Roman Empire was the post-Republican period of ancient Rome. It was characterized by an autocratic form of government and large territorial holdings around the Mediterranean Sea in Europe, North Africa, and Western Asia.

## From Republic to Empire

Rome began as a small city-state on the banks of the Tiber River in central Italy. Through centuries of conquest and political evolution, it grew into a republic and then an empire that dominated the known world.

The transition from Republic to Empire came through a series of civil wars. **Julius Caesar**, though never officially emperor, played a pivotal role. His assassination in 44 BC led to further conflict, ultimately resulting in his adopted son **Augustus** becoming the first Roman Emperor in 27 BC.

## The Pax Romana

The period from Augustus's reign to the death of Marcus Aurelius (27 BC – 180 AD) is known as the **Pax Romana** (Roman Peace). During this roughly 200-year period, the empire experienced relative peace and stability, allowing for tremendous economic and cultural flourishing.

At its greatest extent under Emperor Trajan (117 AD), the Roman Empire covered approximately 5 million square kilometers and had a population of 70 million people — about 21% of the world's population at the time.

## Engineering and Architecture

The Romans were master engineers. Their innovations include:

- **Aqueducts** — carrying fresh water to cities across the empire
- **Roads** — over 400,000 km of roads connected the empire (the origin of "all roads lead to Rome")
- **The Colosseum** — an amphitheater seating 50,000–80,000 spectators
- **The Pantheon** — a temple with a concrete dome that remained the world's largest for 1,300 years
- **Concrete** — the Romans invented a form of concrete that has proven more durable than modern concrete

## Law and Governance

Roman law is one of Rome's most enduring legacies. The concept of **innocent until proven guilty**, the right to face one's accuser, and many other legal principles trace their origins to Roman law. The legal systems of most Western countries are built on Roman foundations.

## The Fall of Rome

The Western Roman Empire fell in 476 AD when the Germanic chieftain Odoacer deposed the last Roman emperor, Romulus Augustulus. Historians debate the causes, but contributing factors include:

- Military overextension
- Economic troubles and overreliance on slave labor
- Political instability and corruption
- Migrations and invasions by Germanic tribes
- The rise of Christianity changing traditional Roman values

The **Eastern Roman Empire** (Byzantine Empire) survived for nearly another thousand years, finally falling to the Ottoman Turks in 1453 AD.

## Legacy

Rome's influence on Western civilization is profound and pervasive. Latin evolved into the Romance languages (Spanish, French, Italian, Portuguese, Romanian). Roman law forms the basis of legal systems worldwide. Roman architecture inspired the Renaissance and beyond. The Catholic Church, centered in Rome, carried Roman administrative structures into the medieval world.
    `,
    category: "ancient",
    period: "27 BC – 476 AD",
    date: "2024-01-20",
    readTime: 9,
    tags: ["Rome", "Caesar", "Augustus", "Empire", "Pax Romana"],
  },
  {
    slug: "black-death",
    title: "The Black Death: Europe's Deadliest Pandemic",
    summary:
      "The Black Death of 1347–1351 killed an estimated 30–60% of Europe's population, fundamentally transforming medieval society.",
    content: `
## Overview

The Black Death was one of the most devastating pandemics in human history, resulting in the deaths of 75–200 million people in Eurasia and North Africa, peaking in Europe from 1347 to 1351. The bacterium *Yersinia pestis* is believed to have been the cause.

## Origins and Spread

The plague likely originated in Central Asia, possibly in the steppes of what is now Kyrgyzstan, in the 1330s. It traveled westward along trade routes, reaching the Crimea by 1347.

From Crimea, it was carried by Genoese merchant ships to Sicily and then spread rapidly throughout Europe. Within three years, it had swept through most of the continent, leaving devastation in its wake.

## The Three Forms of Plague

The Black Death manifested in three forms:

1. **Bubonic Plague** — the most common form, characterized by swollen lymph nodes (buboes) in the groin, armpit, or neck. Transmitted by flea bites. Mortality rate: 30–60%.

2. **Septicemic Plague** — infection of the bloodstream, causing skin to turn black (giving the disease its name). Nearly always fatal.

3. **Pneumonic Plague** — infection of the lungs, spread through respiratory droplets. The most contagious form, with near 100% mortality if untreated.

## Impact on Europe

The demographic impact was catastrophic. Europe's population, which had been around 75 million before the plague, fell to perhaps 50 million by 1400. Some regions lost 60–70% of their population.

### Social Consequences

The massive population loss had profound social effects:

- **Labor shortage** — with so many workers dead, surviving peasants could demand better wages and conditions, accelerating the decline of feudalism
- **Church authority weakened** — the Church's inability to explain or stop the plague led many to question its authority
- **Flagellant movement** — groups of people whipped themselves publicly as penance, believing the plague was God's punishment
- **Jewish persecution** — Jews were falsely blamed for poisoning wells and massacred across Europe

### Economic Consequences

Paradoxically, survivors often found themselves better off economically. With fewer people, there was more land, food, and resources per person. Wages rose, and the standard of living for many peasants improved.

## Medical Understanding

Medieval medicine was powerless against the plague. Physicians had no understanding of germ theory and attributed the disease to "bad air" (miasma), astrological events, or divine punishment.

Treatments included bloodletting, burning aromatic herbs, and applying live chickens to the buboes. None were effective.

## Legacy

The Black Death fundamentally transformed European society:

- It accelerated the end of feudalism
- It contributed to the Renaissance by disrupting old social orders
- It led to advances in public health and quarantine practices
- It profoundly influenced art and literature, with the **Dance of Death** (Danse Macabre) becoming a major artistic theme
- It may have contributed to the Protestant Reformation by weakening the Catholic Church's authority

The plague returned repeatedly throughout the following centuries, with major outbreaks in 1361, 1369, and continuing into the 17th century.
    `,
    category: "medieval",
    period: "1347–1351",
    date: "2024-02-01",
    readTime: 7,
    tags: ["Black Death", "Plague", "Medieval", "Pandemic", "Europe"],
  },
  {
    slug: "french-revolution",
    title: "The French Revolution: Liberty, Equality, Fraternity",
    summary:
      "The French Revolution (1789–1799) was a period of radical political and societal change that overthrew the monarchy and established a republic.",
    content: `
## Overview

The French Revolution was a period of radical political and societal change in France that began with the Estates General of 1789 and ended with the formation of the French Consulate in November 1799. Many of its ideas are considered fundamental principles of liberal democracy.

## Causes

The Revolution had multiple causes:

### Financial Crisis
France was essentially bankrupt after years of costly wars, including support for the American Revolution. The tax system was deeply unfair — the nobility and clergy were largely exempt, while the burden fell on the peasantry.

### Social Inequality
French society was divided into three estates:
- **First Estate**: The clergy (0.5% of population, owned 10% of land)
- **Second Estate**: The nobility (1.5% of population, owned 25% of land)
- **Third Estate**: Everyone else (98% of population)

### Enlightenment Ideas
Philosophers like Voltaire, Rousseau, and Montesquieu had spread ideas about natural rights, popular sovereignty, and the social contract. These ideas inspired demands for political reform.

### Food Shortages
Poor harvests in 1788 led to bread shortages and soaring prices. Hungry people are angry people.

## Key Events

### The Storming of the Bastille (July 14, 1789)
The Bastille was a royal fortress and prison that symbolized royal tyranny. On July 14, 1789, a Parisian mob stormed it, killing its governor and releasing its prisoners. This date is now celebrated as **Bastille Day**, France's national holiday.

### The Declaration of the Rights of Man (August 1789)
The National Assembly adopted this foundational document, proclaiming that "the principle of all sovereignty resides essentially in the nation" and that all men are "born and remain free and equal in rights."

### The Reign of Terror (1793–1794)
Under the radical Jacobin government led by **Maximilien Robespierre**, the Revolution turned violent. An estimated 17,000 people were officially executed by guillotine, with another 10,000 dying in prison. Ironically, Robespierre himself was eventually arrested and guillotined.

### The Rise of Napoleon
The Revolution's instability ultimately led to the rise of **Napoleon Bonaparte**, who seized power in a coup in 1799, ending the Revolutionary period and beginning the Napoleonic Era.

## The Guillotine

The guillotine became the symbol of the Revolution's violence. Designed by Dr. Joseph-Ignace Guillotin as a more humane method of execution (equal for all classes), it was used to execute King Louis XVI, Queen Marie Antoinette, and thousands of others during the Terror.

## Legacy

The French Revolution's impact on world history was enormous:

- It spread the ideals of liberty, equality, and popular sovereignty across Europe and the world
- It inspired revolutions throughout Latin America and Europe
- It led to the Napoleonic Wars, which reshaped the map of Europe
- It established the modern political spectrum of "left" and "right" (from seating arrangements in the National Assembly)
- It demonstrated that ordinary people could overthrow established power structures

The Revolution's motto — **Liberté, Égalité, Fraternité** (Liberty, Equality, Fraternity) — remains France's national motto to this day.
    `,
    category: "modern",
    period: "1789–1799",
    date: "2024-02-10",
    readTime: 8,
    tags: ["France", "Revolution", "Napoleon", "Enlightenment", "Democracy"],
  },
  {
    slug: "world-war-ii",
    title: "World War II: The Deadliest Conflict in History",
    summary:
      "World War II (1939–1945) was a global conflict involving most of the world's nations, resulting in 70–85 million deaths and reshaping the modern world.",
    content: `
## Overview

World War II was a global war that lasted from 1939 to 1945. It involved the vast majority of the world's countries — including all of the great powers — forming two opposing military alliances: the **Allies** and the **Axis**. It was the deadliest conflict in human history, resulting in 70–85 million fatalities.

## Causes

### The Rise of Fascism
The economic devastation of the Great Depression and the humiliating terms of the Treaty of Versailles (which ended World War I) created fertile ground for extremist ideologies. In Germany, **Adolf Hitler** and the Nazi Party rose to power in 1933, promising to restore German greatness.

### German Expansionism
Hitler pursued an aggressive policy of territorial expansion. Germany remilitarized the Rhineland (1936), annexed Austria (1938), and seized Czechoslovakia (1938–1939). Each time, Britain and France pursued a policy of **appeasement**, hoping to avoid another war.

### The Invasion of Poland
On September 1, 1939, Germany invaded Poland. Britain and France, who had guaranteed Poland's independence, declared war on Germany two days later. World War II had begun.

## Major Theaters

### Europe
- **The Fall of France (1940)**: Germany's lightning war (*Blitzkrieg*) defeated France in just six weeks
- **The Battle of Britain (1940)**: The RAF successfully defended Britain against the Luftwaffe in history's first major air campaign
- **Operation Barbarossa (1941)**: Germany's invasion of the Soviet Union, the largest military operation in history
- **D-Day (June 6, 1944)**: Allied forces landed on the beaches of Normandy, beginning the liberation of Western Europe

### The Pacific
- **Pearl Harbor (December 7, 1941)**: Japan's surprise attack on the US naval base brought America into the war
- **The Battle of Midway (1942)**: A decisive US naval victory that turned the tide in the Pacific
- **Island Hopping**: The US strategy of capturing key Pacific islands to advance toward Japan

## The Holocaust

The Holocaust was the systematic, state-sponsored persecution and murder of six million Jews by the Nazi regime. The Nazis also murdered millions of others, including Roma, disabled people, Soviet civilians, and political opponents.

The Holocaust was carried out through mass shootings, gas vans, and ultimately **death camps** — industrial facilities designed for mass murder. The most notorious was **Auschwitz-Birkenau**, where approximately 1.1 million people were killed.

## The End of the War

### Victory in Europe (May 8, 1945)
As Allied forces closed in from east and west, Hitler committed suicide in his Berlin bunker on April 30, 1945. Germany surrendered unconditionally on May 8, 1945 — **V-E Day** (Victory in Europe Day).

### Victory in the Pacific (September 2, 1945)
The US dropped atomic bombs on **Hiroshima** (August 6) and **Nagasaki** (August 9), killing an estimated 129,000–226,000 people. Japan surrendered on August 15, 1945 — **V-J Day** (Victory over Japan Day).

## Legacy

World War II fundamentally reshaped the world:

- The **United Nations** was founded to prevent future conflicts
- The **Cold War** began between the US and Soviet Union
- **Decolonization** accelerated as European powers weakened
- The **State of Israel** was established in 1948
- **Nuclear weapons** changed the nature of warfare and international relations
- The **Nuremberg Trials** established the principle of crimes against humanity
- The **Marshall Plan** rebuilt Western Europe and created the foundation for the EU
    `,
    category: "contemporary",
    period: "1939–1945",
    date: "2024-02-20",
    readTime: 10,
    tags: ["WWII", "Hitler", "Holocaust", "Allies", "Axis", "Nuclear"],
  },
  {
    slug: "ancient-greece",
    title: "Ancient Greece: The Cradle of Western Civilization",
    summary:
      "Ancient Greece laid the foundations for Western philosophy, democracy, science, art, and literature — a legacy that endures to this day.",
    content: `
## Overview

Ancient Greece was a northeastern Mediterranean civilization, existing from the Greek Dark Ages of the 12th–9th centuries BC to the end of classical antiquity (c. 600 AD). It is widely regarded as the foundational culture of Western civilization.

## City-States (Poleis)

Unlike Egypt or Persia, ancient Greece was not a unified empire but a collection of independent **city-states** (poleis). Each city-state had its own government, laws, and culture. The most important were:

- **Athens** — center of democracy, philosophy, and the arts
- **Sparta** — a militaristic society focused on warfare and discipline
- **Corinth** — a major commercial center
- **Thebes** — rose to prominence in the 4th century BC

## Democracy: Athens' Greatest Gift

Athens is credited with inventing **democracy** (from Greek: *demos* = people, *kratos* = power). Under the reforms of **Cleisthenes** (508 BC), Athenian citizens could participate directly in government.

However, Athenian democracy had significant limitations — women, slaves, and foreigners could not participate. Still, the concept of citizen self-governance was revolutionary and has shaped political thought ever since.

## Philosophy

Ancient Greece produced some of history's greatest philosophers:

- **Socrates (470–399 BC)** — developed the Socratic method of inquiry; executed for "corrupting the youth"
- **Plato (428–348 BC)** — student of Socrates; wrote *The Republic*; founded the Academy
- **Aristotle (384–322 BC)** — student of Plato; tutor of Alexander the Great; wrote on virtually every subject

Their ideas about ethics, politics, metaphysics, and epistemology continue to influence Western thought.

## The Persian Wars

The Persian Wars (499–449 BC) were a series of conflicts between the Greek city-states and the Persian Empire. Key battles include:

- **Marathon (490 BC)** — Athens defeated a Persian invasion force; a messenger ran 26 miles to Athens to announce the victory (the origin of the marathon race)
- **Thermopylae (480 BC)** — 300 Spartans and their allies held off a massive Persian army for three days
- **Salamis (480 BC)** — the Greek navy decisively defeated the Persian fleet

## Alexander the Great

**Alexander III of Macedon** (356–323 BC) was one of history's greatest military commanders. By the time of his death at age 32, he had created one of the largest empires in history, stretching from Greece to northwestern India.

His conquests spread Greek culture (Hellenism) throughout the Middle East and Central Asia, creating a cosmopolitan world that blended Greek, Persian, Egyptian, and Indian influences.

## Art and Architecture

Greek art and architecture set standards that influenced Western art for millennia:

- The **Parthenon** on the Acropolis of Athens remains one of the world's most admired buildings
- Greek sculpture achieved unprecedented naturalism
- Greek theater — both tragedy and comedy — established dramatic forms still used today

## Legacy

Ancient Greece's contributions to Western civilization are immeasurable:

- **Democracy** and political philosophy
- **Philosophy** and rational inquiry
- **Mathematics** (Pythagoras, Euclid, Archimedes)
- **Medicine** (Hippocrates — the Hippocratic Oath)
- **History** as a discipline (Herodotus, Thucydides)
- **Olympic Games** (first held in 776 BC)
- **Literature** (Homer's *Iliad* and *Odyssey*)
    `,
    category: "ancient",
    period: "800 BC – 146 BC",
    date: "2024-03-01",
    readTime: 9,
    tags: ["Greece", "Athens", "Sparta", "Democracy", "Philosophy", "Alexander"],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter((a) => a.category === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getFeaturedArticles(count = 3): Article[] {
  return articles.slice(0, count);
}
