// Family data (3 generations)
const familyData = {
  name: "William Doe",
  age: 80,
  image: "https://randomuser.me/api/portraits/men/5.jpg",
  children: [
    {
      name: "Robert Doe",
      age: 55,
      image: "https://randomuser.me/api/portraits/men/10.jpg",
      children: [
        {
          name: "David Doe",
          age: 30,
          image: "https://randomuser.me/api/portraits/men/20.jpg",
          children: [
            {
              name: "Ethan Doe",
              age: 10,
              image: "https://randomuser.me/api/portraits/men/40.jpg",
              children: []
            },
            {
              name: "Ella Doe",
              age: 8,
              image: "https://randomuser.me/api/portraits/women/40.jpg",
              children: []
            }
          ]
        },
        {
          name: "Emily Doe",
          age: 28,
          image: "https://randomuser.me/api/portraits/women/20.jpg",
          children: []
        }
      ]
    },
    {
      name: "Linda Doe",
      age: 50,
      image: "https://randomuser.me/api/portraits/women/15.jpg",
      children: [
        {
          name: "Sophia Doe",
          age: 25,
          image: "https://randomuser.me/api/portraits/women/25.jpg",
          children: []
        },
        {
          name: "James Doe",
          age: 22,
          image: "https://randomuser.me/api/portraits/men/25.jpg",
          children: []
        }
      ]
    }
  ]
};

// Render tree recursively
function renderTree(person) {
  const node = document.createElement("div");
  node.className = "node";

  const card = document.createElement("div");
  card.className = "person-card";
  card.innerHTML = `
    <img src="${person.image}" alt="${person.name}">
    <h3>${person.name}</h3>
    <p>Age: ${person.age}</p>
  `;
  node.appendChild(card);

  if (person.children && person.children.length > 0) {
    const childrenContainer = document.createElement("div");
    childrenContainer.className = "children";

    person.children.forEach(child => {
      const childNode = renderTree(child);
      childrenContainer.appendChild(childNode);
    });

    node.appendChild(childrenContainer);
  }

  return node;
}




function drawLine(parentElement, childElement) {
  const parentBox = parentElement.getBoundingClientRect();
  const childBox = childElement.getBoundingClientRect();
  const svg = document.getElementById("connections");

  const scrollX = window.scrollX;
  const scrollY = window.scrollY;

  const startX = parentBox.left + parentBox.width / 2 + scrollX;
  const startY = parentBox.bottom + scrollY;

  const endX = childBox.left + childBox.width / 2 + scrollX;
  const endY = childBox.top + scrollY;

  const midY = (startY + endY) / 2;

  // Line from parent bottom to circle
  const line1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line1.setAttribute("x1", startX);
  line1.setAttribute("y1", startY);
  line1.setAttribute("x2", startX);
  line1.setAttribute("y2", midY - 7);
  line1.setAttribute("stroke", "black");
  line1.setAttribute("stroke-width", "2");


  const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  circle.setAttribute("cx", startX);
  circle.setAttribute("cy", midY);
  circle.setAttribute("r", 7);
  circle.setAttribute("fill", "white");
  circle.setAttribute("stroke", "black");
  circle.setAttribute("stroke-width", "1");
  circle.style.overflow = "hidden";


  const line2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line2.setAttribute("x1", startX);
  line2.setAttribute("y1", midY);
  line2.setAttribute("x2", endX);
  line2.setAttribute("y2", endY);
  line2.setAttribute("stroke", "black");
  line2.setAttribute("stroke-width", "2");

  svg.appendChild(line1);
  svg.appendChild(line2);
  svg.appendChild(circle);
}

function renderConnections() {
  const svg = document.getElementById("connections");
  svg.innerHTML = ""; // clear old lines
  svg.setAttribute("width", document.body.scrollWidth);
  svg.setAttribute("height", document.body.scrollHeight);

  function connect(parentNode) {
    const parentCard = parentNode.querySelector(".person-card");
    const childNodes = parentNode.querySelectorAll(":scope > .children > .node");

    childNodes.forEach(childNode => {
      const childCard = childNode.querySelector(".person-card");
      drawLine(parentCard, childCard);
      connect(childNode);
    });
  }

  connect(document.querySelector(".tree .node"));
}



window.onload = renderConnections;
window.onresize = renderConnections;
window.onscroll = renderConnections;



window.onload = renderConnections;
window.onresize = renderConnections;
window.onscroll = renderConnections;


// Build tree
const treeRoot = renderTree(familyData);
document.getElementById("tree").appendChild(treeRoot);

// Connect after DOM load
window.onload = () => {
  const svg = document.getElementById("connections");
  svg.setAttribute("width", window.innerWidth);
  svg.setAttribute("height", window.innerHeight);

  function connect(parentNode) {
    const parentCard = parentNode.querySelector(".person-card");
    const childNodes = parentNode.querySelectorAll(":scope > .children > .node");

    childNodes.forEach(childNode => {
      const childCard = childNode.querySelector(".person-card");
      drawLine(parentCard, childCard);
      connect(childNode);
    });
  }

  connect(document.querySelector(".tree .node"));
};
