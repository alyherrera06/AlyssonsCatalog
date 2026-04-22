/*
 * Data Catalog Project Starter Code - SEA Stage 2
 * The Monarch Effect Catalog
 * The contributions immigrants make in the United States
 */

let contributions = [
{
  id: 1,
  title: "Economic growth",
  category: "Economy",
  description: "Immigrants contribute to U.S. GDP and long-term economic growth. They also pay nearly $100 billion in recent years, including about $60 billion in federal taxes helping fund public services and strengthening the U.S. economy. (Economic Policy Institute)",
  sources: ["The U.S. benefits from immigration but policy reforms needed to maximize gains"],
  image: "https://images.pexels.com/photos/6877858/pexels-photo-6877858.jpeg",
},
{
    id: 2,
    title: "Workforce Stability",
    category: "Workforce",
    description: `Immigrants help fill labor shortages in essential industries like healthcare and agriculture. They are the backbone of our communities.
    According to UCLA Latino Policy & Politics Institute, 10.7 million Latino immigrants are in the labor force, accounting for 76% of the countrys Latino immigrant workforce.`,
    sources: ["What the United States Economy Stands to Lose: Latino Immigrant Labor in the Crosshairs"],
    image:
      "https://latino.ucla.edu/wp-content/uploads/2025/11/iStock-1310643662-construction-workers-2048x1365.jpg"
  },
  {
    id: 3,
    title: "Innovation & Businesses",
    category: "Business",
    description: `Immigrants are highly represented among entrepreneurs and startup founders.
    According to a Stanford University article, Immigrant inventors contributions go beyond their own work they also make their native-born collaborators more productive. To arrive at this finding, Diamond and her team identified inventors who died before they turned 60 and examined the output of people who had co-authored a patent with that individual before their early death (Stanford research).`,
    sources: ["A new look at immigrants’ outsize contribution to innovation in the US"],
    image:
      "https://siepr.stanford.edu/sites/g/files/sbiybj16606/files/styles/responsive_large/public/media/image/diamond_immigrant_innovation_chart_0.png.webp?itok=Oh0rFUrD"
  }

];
  function showCards(data = contributions) {
  const container = document.getElementById("card-container");
  container.innerHTML = "";

  const template = document.querySelector(".card");

  data.forEach((item) => {
    const card = template.cloneNode(true);
    card.style.display = "block";

    // main content
    card.querySelector("h2").textContent = item.title;
    card.querySelector("img").src = item.image;
    card.querySelector("img").alt = item.title;

    const desc = card.querySelector(".description");
    if (desc) desc.textContent = item.description;

    if (item.sources) {
    const src = document.createElement("p");
    src.className = "sources";
    src.textContent = "Source: " + item.sources.join(", ");
    card.querySelector(".card-content").appendChild(src);
}

    container.appendChild(card);
  });
}
function filterByCategory(category) {
  let filtered = contributions.filter(
    (item) => item.category === category
  );
  showCards(filtered);
}

function searchCards() {
  let input = document
    .getElementById("search")
    .value.toLowerCase();

  let results = contributions.filter(
    (item) =>
      item.title.toLowerCase().includes(input) ||
      item.description.toLowerCase().includes(input) ||
      item.category.toLowerCase().includes(input)
  );

  showCards(results);
}

function resetCards() {
  showCards();
}

document.addEventListener("DOMContentLoaded", showCards);