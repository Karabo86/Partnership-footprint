/* Partners grouped by province/region for national, then by country for African/International */

const PROVINCE_GROUPS = [
  {
    id: "gauteng",
    label: "Gauteng",
    scope: "national",
    lat: -26.27, lng: 28.11,
    partners: [
      { name: "Water Institute of Southern Africa (WISA)", cb: true, kd: true, rdi: false, notes: "Strengthening technical capabilities via training for municipal water/wastewater management. Co-convening of WISA YWP Conferences (2025, 2027, 2029) and WISA Biennial Conferences (2026, 2028).", url: "https://wisa.org.za/" },
      { name: "SA Wetlands Society", cb: true, kd: true, rdi: false, notes: "National Wetlands Indaba (knowledge-sharing and sector capacity).", url: "https://sawetlandsociety.org/" },
      { name: "South African International Water Week (SAIWW)", cb: true, kd: true, rdi: false, notes: "Co-convening major sector event (knowledge dissemination, networking).", url: "https://saiww.co.za/" },
      { name: "Association of Water and Sanitation Institutions of South Africa (AWSISA)", cb: true, kd: true, rdi: false, notes: "Knowledge Partner for the 2026 AWISISA Africa & Global South Water & Sanitation Dialogue and WRC@55 anniversary.", url: "https://www.awsisa.org.za/" },
      { name: "SA Groundwater Association (GWD/GSSA)", cb: true, kd: true, rdi: false, notes: "Planning and implementation of the Biennial Groundwater Conference.", url: "https://gwd.org.za/" },
      { name: "SA Local Government Association (SALGA)", cb: true, kd: false, rdi: true, notes: "Human capital development and support/advisory; linked to research & innovation for municipalities.", url: "https://www.salga.org.za/" },
      { name: "National Research Foundation (NRF)", cb: true, kd: true, rdi: true, notes: "Establishment of jointly funded Research Chairs under the South African Research Chairs Initiative (SARChI).", url: "https://www.nrf.ac.za/" },
      { name: "Gauteng COGTA (GCOGTA)", cb: true, kd: true, rdi: true, notes: "Dissemination, technology demonstrations, municipal capacity building; spatial tools training.", url: "https://www.cogta.gov.za/" },
      { name: "Council for Scientific and Industrial Research (CSIR)", cb: false, kd: true, rdi: true, notes: "Co-host knowledge sharing/dissemination and strategic RDI collaboration.", url: "https://www.csir.co.za/" },
      { name: "EWSETA", cb: true, kd: false, rdi: false, notes: "Skills development and bursary/coordination initiatives.", url: "https://ewseta.org.za/" },
      { name: "National Science and Technology Forum (NSTF)", cb: false, kd: true, rdi: false, notes: "Award sponsorship to profile and recognise innovation and contributions.", url: "https://nstf.org.za/" },
      { name: "Department of Science, Technology & Innovation (DSTI)", cb: false, kd: false, rdi: true, notes: "SASTEP extension – Earth Auger Remedial Project (Chris Hani DM, eThekwini) and Water RDI Roadmap extension.", url: "https://www.dsti.gov.za/" },
      { name: "Technology Innovation Agency (TIA)", cb: false, kd: false, rdi: true, notes: "VVISDP Phase 2 to support municipal uptake of innovative water technology solutions.", url: "https://www.tia.org.za/" },
      { name: "City of Tshwane", cb: false, kd: false, rdi: true, notes: "Collaboration on agreed projects and joint monitoring (project-based).", url: "https://www.tshwane.gov.za/" },
      { name: "Council for Geoscience (CGS)", cb: false, kd: false, rdi: true, notes: "Research, geoscientific advice and development.", url: "https://www.geoscience.org.za/" },
      { name: "DWS – Water & Sanitation Education Programme", cb: true, kd: true, rdi: false, notes: "Education programme implementation (awareness, education and outreach).", url: "#" },
      { name: "DWS – Shit Flow Diagram Capacity-Building Programme", cb: true, kd: true, rdi: false, notes: "Capacity-building programme for DWS and Water Services Authorities.", url: "#" },
      { name: "Department of Water and Sanitation (DWS)", cb: false, kd: true, rdi: true, notes: "WRC-DWS MoA 2nd addendum for specialist support on validation/verification of existing lawful water use and compulsory licensing.", url: "#" },
      { name: "Rand Water", cb: true, kd: true, rdi: true, notes: "Jointly tackle national water challenges across climate, quality, services, capacity, and technology investment.", url: "https://www.randwater.co.za/" },
      { name: "National Institute for Communicable Diseases (NICD)", cb: true, kd: false, rdi: true, notes: "Water/environmental quality research and surveillance; capacity programmes.", url: "https://www.nicd.ac.za/" },
      { name: "South African Weather Service (SAWS)", cb: true, kd: true, rdi: true, notes: "Build and operationalise a National Early Warning System; data/services and human capital development for climate-water information.", url: "https://www.weathersa.co.za/" },
      { name: "Department of Basic Education (DBE)", cb: false, kd: true, rdi: true, notes: "Research and development of technology/innovation for sustainable water and sanitation to schools; advisory for the SAFE programme.", url: "#" },
      { name: "Johannesburg Water", cb: false, kd: false, rdi: true, notes: "Innovation showcase for water and sanitation; test beds for demonstration of RDI solutions and knowledge exchange.", url: "https://www.johannesburgwater.co.za/" },
      { name: "Development Bank of Southern Africa (DBSA)", cb: false, kd: false, rdi: true, notes: "Research projects on non-revenue water, performance-based contracts and aquifers as water source.", url: "https://www.dbsa.org/" }
    ]
  },
  {
    id: "kwazulu-natal",
    label: "KwaZulu-Natal",
    scope: "national",
    lat: -29.45, lng: 30.35,
    partners: [
      { name: "Institute of Municipal Engineering (IMESA)", cb: true, kd: true, rdi: false, notes: "Training workshops and capacity building for municipalities; best-practice guidance.", url: "https://imesa.org.za/" },
      { name: "SA Hydrological Society", cb: true, kd: true, rdi: false, notes: "Symposium and workshops (professional knowledge exchange).", url: "https://www.southafricanhydrologicalsociety.org.za/" },
      { name: "UKZN Global WASH Centre", cb: true, kd: true, rdi: true, notes: "Centre positioning plus implementation of water research projects and stakeholder engagements.", url: "https://washcentre.ukzn.ac.za/" },
      { name: "eThekwini Municipality", cb: false, kd: false, rdi: true, notes: "Strategic collaboration to strengthen water and sanitation research and innovation.", url: "https://www.durban.gov.za/" },
      { name: "Society for Ecological Restoration – Africa Chapter", cb: true, kd: true, rdi: false, notes: "Co-convene the annual Africa Ecological Restoration Symposia targeting researchers, practitioners and policy makers.", url: "https://chapter.ser.org/africa/" }
    ]
  },
  {
    id: "western-cape",
    label: "Western Cape",
    scope: "national",
    lat: -33.75, lng: 19.05,
    partners: [
      { name: "City of Cape Town Municipality", cb: false, kd: false, rdi: true, notes: "SASTEP demonstration and installation of innovative sanitation technologies at 5 pilot sites.", url: "https://www.capetown.gov.za/" },
      { name: "Old Mutual Foundation", cb: false, kd: false, rdi: true, notes: "Project-based funding partnership.", url: "https://www.oldmutual.co.za/about/" },
      { name: "Langeberg Local Municipality", cb: false, kd: false, rdi: true, notes: "Pilot research project testing the ProtApp technology for water and wastewater treatment works.", url: "https://www.langeberg.gov.za/" },
      { name: "Green Building Council of South Africa (GBCSA)", cb: false, kd: false, rdi: true, notes: "Development of a water and sanitation efficiency guide for green buildings in South Africa.", url: "https://www.gbcsa.org.za/" },
      { name: "South African National Space Agency (SANSA)", cb: false, kd: false, rdi: true, notes: "Build and operationalise a National Early Warning System; collaborate on Earth Observations for water sector monitoring.", url: "https://www.sansa.org.za/" },
      { name: "Theewaterskloof Municipality (Blue Deal & Dutch Water Authorities)", cb: false, kd: false, rdi: true, notes: "SASTEP Project – demonstration of innovative sanitation technologies in Villiersdorp.", url: "#" }
    ]
  },
  {
    id: "eastern-cape",
    label: "Eastern Cape",
    scope: "national",
    lat: -32.5, lng: 26.5,
    partners: [
      { name: "Eastern Cape COGTA, Disaster Management Centre & DWS", cb: true, kd: true, rdi: true, notes: "Skills transfer/capacity building, workshops, knowledge network plus fit-for-purpose innovations.", url: "https://www.eccogta.gov.za/" },
      { name: "Blue Crane Local Municipality", cb: false, kd: false, rdi: true, notes: "Pilot research project testing ProtApp technology for water/wastewater treatment works.", url: "https://www.bcrm.gov.za/" },
      { name: "Sarah Baartman District Municipality", cb: false, kd: false, rdi: true, notes: "Projects on climate change, food security, water quality and water resources management.", url: "https://www.sarahbaartman.co.za/" },
      { name: "Sundays River Valley Local Municipality", cb: false, kd: false, rdi: true, notes: "Project-based collaboration in water research and innovation.", url: "https://www.srvm.gov.za/" },
      { name: "Eastern Cape Office of the Premier", cb: true, kd: true, rdi: true, notes: "Strategic collaboration in RDI, knowledge dissemination, stakeholder engagements, technology/innovation collaboration and capacity building.", url: "#" }
    ]
  },
  {
    id: "limpopo",
    label: "Limpopo",
    scope: "national",
    lat: -23.4, lng: 29.5,
    partners: [
      { name: "Limpopo Office of the Premier", cb: true, kd: false, rdi: true, notes: "Strengthen enabling environment; climate resilience and multiple-use water services (project-based).", url: "https://www.limpopo.gov.za/" },
      { name: "Letaba Estates African Reality Trust", cb: false, kd: false, rdi: true, notes: "Research on hydropower potential and irrigation modernisation; knowledge transfer for citrus farming water management.", url: "https://www.letaba.com/le" },
      { name: "Mopani District Municipality", cb: false, kd: false, rdi: true, notes: "Strategic collaboration in water/sanitation research and innovation (project-based).", url: "https://www.mopani.gov.za/" },
      { name: "Greater Giyani Local Municipality", cb: false, kd: false, rdi: true, notes: "Strategic collaboration in water/sanitation research and innovation (project-based).", url: "https://www.greatergiyani.gov.za/" },
      { name: "University of Limpopo & University of Venda", cb: true, kd: true, rdi: true, notes: "Centres of Excellence in science and technology to stimulate distinction in research and generate highly qualified human resource capacity.", url: "https://www.ul.ac.za/" }
    ]
  },
  {
    id: "mpumalanga",
    label: "Mpumalanga",
    scope: "national",
    lat: -25.5, lng: 30.7,
    partners: [
      { name: "University of Mpumalanga", cb: true, kd: false, rdi: true, notes: "Anchor university for provincial RDI collaboration; supports addressing provincial water challenges.", url: "https://www.ump.ac.za/" }
    ]
  },
  {
    id: "north-west",
    label: "North-West",
    scope: "national",
    lat: -26.7, lng: 26.0,
    partners: [
      { name: "North-West University", cb: true, kd: false, rdi: true, notes: "Anchor university for provincial RDI collaboration (project-based partnership).", url: "https://www.nwu.ac.za/" }
    ]
  },
  {
    id: "free-state",
    label: "Free State",
    scope: "national",
    lat: -29.1, lng: 26.2,
    partners: [
      { name: "Combined Congress (Soil Science, Horticultural Sciences, Crop Production)", cb: false, kd: true, rdi: false, notes: "Co-convene annual congress; student support and awards (knowledge-sharing platform).", url: "https://combinedcongress.org.za/" }
    ]
  },
  {
    id: "northern-cape",
    label: "Northern Cape",
    scope: "national",
    lat: -29.0, lng: 23.5,
    partners: [
      { name: "Sol Plaatjie University (SPU)", cb: true, kd: false, rdi: true, notes: "Establishment of Arid Regional Water Research Center to build RDI capacity and address regional challenges.", url: "https://www.spu.ac.za/" }
    ]
  },

  /* ── AFRICAN ── */
  {
    id: "sadc-waternetonline",
    label: "Zimbabwe (SADC WaterNet)",
    scope: "african",
    lat: -17.8, lng: 31.05,
    partners: [
      { name: "SADC WaterNet", cb: true, kd: true, rdi: true, notes: "Symposia, masterclasses, summer school, MSc programme and joint publications.", url: "https://www.waternetonline.org/" }
    ]
  },
  {
    id: "kenya",
    label: "Kenya",
    scope: "african",
    lat: -1.29, lng: 36.82,
    partners: [
      { name: "African Academy of Sciences (AAS)", cb: false, kd: true, rdi: true, notes: "Exchange information, technologies and best practices; publications; co-convening events.", url: "https://aasciences.africa/" }
    ]
  },
  {
    id: "cote-divoire",
    label: "Côte d'Ivoire",
    scope: "african",
    lat: 5.35, lng: -4.0,
    partners: [
      { name: "African Water & Sanitation Association (AfWASA)", cb: true, kd: true, rdi: true, notes: "Human capital development, innovation sharing/co-learning, test sites for demonstrations.", url: "https://afwasa.org/en" }
    ]
  },
  {
    id: "senegal",
    label: "Senegal",
    scope: "african",
    lat: 14.72, lng: -17.45,
    partners: [
      { name: "EDE International", cb: false, kd: false, rdi: true, notes: "Implement innovative sanitation technology demonstration projects in Africa.", url: "https://www.cabinetede.com/en" }
    ]
  },

  /* ── INTERNATIONAL ── */
  {
    id: "netherlands",
    label: "Netherlands",
    scope: "international",
    lat: 52.37, lng: 5.3,
    partners: [
      { name: "Wetskills Foundation", cb: true, kd: true, rdi: false, notes: "Programme collaboration to empower young talent through learning and exchange.", url: "https://wetskills.com/" },
      { name: "WETSUS", cb: true, kd: false, rdi: false, notes: "Two-year pilot to support South African students enrolled in WETSUS Water postgraduate programmes.", url: "https://www.wetsus.nl/" }
    ]
  },
  {
    id: "usa",
    label: "United States of America",
    scope: "international",
    lat: 38.9, lng: -97.0,
    partners: [
      { name: "Bill & Melinda Gates Foundation (BMGF)", cb: false, kd: true, rdi: false, notes: "WASH communication support and awareness mainstreaming to increase inclusivity in WSH education.", url: "https://www.gatesfoundation.org/" },
      { name: "UNICEF", cb: true, kd: true, rdi: true, notes: "Collaboration on water resources, WASH, water quality, climate change, food systems, youth and citizen science projects.", url: "https://www.unicef.org/" }
    ]
  },
  {
    id: "kenya-unep",
    label: "Kenya (UNEP)",
    scope: "international",
    lat: -1.24, lng: 37.2,
    partners: [
      { name: "United Nations Environment Programme (UNEP)", cb: false, kd: false, rdi: true, notes: "Small-Scale Funding Agreement on Wastewater Surveillance for Africa (WWS) project.", url: "https://www.unep.org/" }
    ]
  },
  {
    id: "australia",
    label: "Australia",
    scope: "international",
    lat: -25.27, lng: 133.78,
    partners: [
      { name: "Global Water Research Coalition (GWRC)", cb: false, kd: true, rdi: true, notes: "Generate, exchange and communicate knowledge through research collaborations on the urban water cycle.", url: "https://globalwaterresearchcoalition.net/" }
    ]
  },
  {
    id: "switzerland",
    label: "Switzerland",
    scope: "international",
    lat: 46.95, lng: 7.45,
    partners: [
      { name: "UNOPS Sanitation & Hygiene Fund", cb: true, kd: true, rdi: true, notes: "Knowledge sharing, joint learning and joint activities to promote uptake of non-sewered sanitation solutions.", url: "https://www.shfund.org/" }
    ]
  },
  {
    id: "thailand",
    label: "Thailand",
    scope: "international",
    lat: 14.07, lng: 100.61,
    partners: [
      { name: "Asian Institute of Technology (AIT)", cb: true, kd: false, rdi: true, notes: "Research/development and academic exchange focused on SDG6 (water and sanitation).", url: "https://ait.ac.th/" }
    ]
  },
  {
    id: "panama",
    label: "Panama",
    scope: "international",
    lat: 8.99, lng: -79.52,
    partners: [
      { name: "Belmont Forum", cb: false, kd: true, rdi: true, notes: "Multilateral partnership with NRF on the Africa Regional Call; co-funding research under the Water-Energy-Food-Health Nexus theme (FEWTURE project).", url: "https://belmontforum.org/about/" }
    ]
  },
  {
    id: "germany",
    label: "Germany",
    scope: "international",
    lat: 52.52, lng: 10.5,
    partners: [
      { name: "German Federal Ministry of Education and Research (BMBF)", cb: false, kd: true, rdi: true, notes: "Water Security for Africa (WASA) inter-ministerial programme; co-funding the CoHYDIM-SA project on hydrometeorological information systems.", url: "https://www.bmftr.bund.de/" }
    ]
  },
  {
    id: "belgium",
    label: "Belgium",
    scope: "international",
    lat: 50.85, lng: 4.35,
    partners: [
      { name: "EU HORIZON Consortium (SOLICIR)", cb: false, kd: false, rdi: true, notes: "SOLICIR project on circular and decentralised water management solutions; WRC contributes to 3 work packages including Human-Derived Fertiliser Commercialisation Pathways.", url: "https://research-and-innovation.ec.europa.eu/" }
    ]
  }
];