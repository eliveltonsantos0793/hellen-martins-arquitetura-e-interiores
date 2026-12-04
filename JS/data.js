const image = (id, width = 1400) => "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + width + "&q=85";

export const siteData = {
  identity: {
    officialName: "Hellen Martins",
    displayName: "Hellen Martins",
    professionalLabel: "Arquitetura e Interiores",
    brandLabel: "Hellen Martins — Arquitetura e Interiores"
  },
  seo: {
    title: "Hellen Martins — Arquitetura e Interiores",
    description: "Hellen Martins — Arquitetura e Interiores. Conheça a identidade e a proposta institucional."
  },
  contact: {
    email: null,
    phone: null,
    whatsapp: null,
    whatsappMessage: null
  },
  location: {
    address: null,
    municipality: null,
    mapsUrl: "https://maps.app.goo.gl/VDui8QiH258U9zWGA?g_st=ic"
  },
  developer: {
    name: null,
    cnpj: null,
    website: null
  },
  services: [
    { id: "arquitetura", title: "Arquitetura", description: "", status: "pending" },
    { id: "interiores", title: "Design de interiores", description: "", status: "pending" },
    { id: "paisagismo", title: "Paisagismo", description: "", status: "pending" },
    { id: "consultoria", title: "Consultoria em arquitetura e interiores", description: "", status: "pending" },
    { id: "sustentavel", title: "Arquitetura sustentável", description: "", status: "pending" },
    { id: "biofilica", title: "Arquitetura biofílica", description: "", status: "pending" },
    { id: "minimalista", title: "Arquitetura minimalista", description: "", status: "pending" },
    { id: "residencial", title: "Projetos residenciais", description: "", status: "pending" },
    { id: "reformas", title: "Reformas e transformação de espaços", description: "", status: "pending" }
  ],
  projects: [],
  visualReferences: [
    { id: "ref-01", title: "Luz e matéria", image: image("photo-1600210492486-724fe5c67fb0"), description: "Referência visual de composição, iluminação e materiais naturais." },
    { id: "ref-02", title: "Volumes contemporâneos", image: image("photo-1600607687939-ce8a6c25118c"), description: "Referência visual de volumes, proporções e texturas." },
    { id: "ref-03", title: "Interiores serenos", image: image("photo-1600210491892-03d54c0aaf87"), description: "Referência visual de interiores em paleta neutra." },
    { id: "ref-04", title: "Arquitetura residencial", image: image("photo-1600585154340-be6161a56a0c"), description: "Referência visual de arquitetura residencial contemporânea." },
    { id: "ref-05", title: "Detalhes e acabamentos", image: image("photo-1600607688969-a5bfcd646154"), description: "Referência visual de detalhes e acabamentos." },
    { id: "ref-06", title: "Integração de ambientes", image: image("photo-1600566753190-17f0baa2a6c3"), description: "Referência visual de integração entre ambientes." }
  ]
};