// Colour + short code per country. Add a line here when you log a concert in a new country.
const COUNTRIES = {
  Malaysia: { code: "MY", color: "#4fd1a5" },
  Singapore: { code: "SG", color: "#5eb8ff" },
  Japan: { code: "JP", color: "#c792ea" },
};

export const country = (name) => COUNTRIES[name] ?? { code: (name ?? "??").slice(0, 2).toUpperCase(), color: "#8592ab" };
