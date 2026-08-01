export type Project = {
  id: string;
  title: string;
  location: string;
  year: string;
  typology: string;
  description: string;
  image: string;
  span: "full" | "half";
};

export const projects: Project[] = [
  {
    id: "casa-horizonte",
    title: "Casa Horizonte",
    location: "Malibu, California",
    year: "2024",
    typology: "Residence",
    description:
      "A cliffside dwelling calibrated to light, tide, and silence—horizontal planes that frame the Pacific without competing with it.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=80",
    span: "full",
  },
  {
    id: "lattice-pavilion",
    title: "Lattice Pavilion",
    location: "Kyoto, Japan",
    year: "2023",
    typology: "Cultural",
    description:
      "A timber lattice that dissolves the boundary between garden and gallery, casting shifting patterns with every hour of sun.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    span: "half",
  },
  {
    id: "northline",
    title: "Northline House",
    location: "Oslo, Norway",
    year: "2023",
    typology: "Residence",
    description:
      "Nordic restraint rendered in stone and glass—an architecture of thresholds that gathers warmth against the winter light.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    span: "half",
  },
  {
    id: "atrium-gallery",
    title: "Atrium Gallery",
    location: "Lisbon, Portugal",
    year: "2022",
    typology: "Cultural",
    description:
      "A restored warehouse opened to sky—volume as exhibition, daylight as curator.",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8624?auto=format&fit=crop&w=2400&q=80",
    span: "full",
  },
  {
    id: "grove-courtyard",
    title: "Grove Courtyard",
    location: "Oaxaca, Mexico",
    year: "2022",
    typology: "Residence",
    description:
      "Rooms arranged around a planted court; thick adobe walls hold cool air and the scent of orange blossom.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
    span: "half",
  },
  {
    id: "ridge-studio",
    title: "Ridge Studio",
    location: "Tuscany, Italy",
    year: "2021",
    typology: "Workspace",
    description:
      "A maker’s atelier cut into the hillside—working light from the north, vineyard views to the south.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
    span: "half",
  },
];

export const studio = {
  name: "Meridian",
  tagline: "Architecture shaped by light, land, and human ritual.",
  principal: "Elena Voss",
  founded: "2014",
  based: "Los Angeles & Copenhagen",
  email: "studio@meridian.arch",
  phone: "+1 (323) 555-0142",
  address: "2148 Sunset Boulevard, Suite 400\nLos Angeles, CA 90026",
};
