var partnerImages = [
  { src: "images/partnerA.jpg", alt: "Partner A" },
  { src: "images/partnerB.png", alt: "Partner B" },
  { src: "images/partnerC.jpg", alt: "Partner C" },
  { src: "images/partnerD.jpg.jpeg", alt: "Partner D" },
  { src: "images/partnerE.jpg", alt: "Partner E" },
  { src: "images/partnerF.png", alt: "Partner F" }
];

var partnersList = document.getElementById("partners");

for (var i = 0; i < partnerImages.length; i++) {
  var li = document.createElement("li");
  var img = document.createElement("img");
  img.setAttribute("src", partnerImages[i].src);
  img.setAttribute("alt", partnerImages[i].alt);
  li.appendChild(img);
  partnersList.appendChild(li);
}