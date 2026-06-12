const links = [
  { texto: "Google", url: "https://google.com" },
  { texto: "YouTube", url: "https://youtube.com" },
  { texto: "GitHub", url: "https://github.com" },
];

const tags = links.map((link) => {
  return `<a href="${link.url}">${link.texto}</a>`;
});

console.log(tags);
