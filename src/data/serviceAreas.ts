export interface ServiceLocation {
  city: string;
  county: string;
  zipCodes: string[];
  services: string[];
  responseTime: string;
}

export interface CountyInfo {
  county: string;
  cities: number;
  totalZipCodes: number;
  population: string;
  specialties: string[];
}

export const serviceAreas: ServiceLocation[] = [
  {
    city: "Laurel",
    county: "Prince George's County",
    zipCodes: ["20707", "20708", "20709", "20723", "20724"],
    services: ["All Services", "24/7 Nursing", "Emergency Response"],
    responseTime: "1-2 hours",
  },
  {
    city: "College Park",
    county: "Prince George's County",
    zipCodes: ["20740", "20741", "20742"],
    services: ["All Services", "University Area Specialists"],
    responseTime: "1-3 hours",
  },
  {
    city: "Greenbelt",
    county: "Prince George's County",
    zipCodes: ["20770", "20771"],
    services: ["All Services", "Senior Community Focus"],
    responseTime: "1-2 hours",
  },
  {
    city: "Bowie",
    county: "Prince George's County",
    zipCodes: ["20715", "20716", "20717", "20718", "20719", "20720", "20721"],
    services: ["All Services", "24/7 Coverage"],
    responseTime: "1-2 hours",
  },
  {
    city: "Silver Spring",
    county: "Montgomery County",
    zipCodes: ["20901", "20902", "20903", "20904", "20905", "20906", "20910"],
    services: ["All Services", "Multilingual Staff"],
    responseTime: "2-3 hours",
  },
  {
    city: "Hyattsville",
    county: "Prince George's County",
    zipCodes: ["20781", "20782", "20783", "20784", "20785"],
    services: ["All Services", "Community Focused"],
    responseTime: "1-2 hours",
  },
  {
    city: "Riverdale",
    county: "Prince George's County",
    zipCodes: ["20737", "20738"],
    services: ["All Services"],
    responseTime: "1-3 hours",
  },
  {
    city: "Bladensburg",
    county: "Prince George's County",
    zipCodes: ["20710", "20711"],
    services: ["All Services"],
    responseTime: "1-2 hours",
  },
];

export const countyInfo: CountyInfo[] = [
  {
    county: "Prince George's County",
    cities: 6,
    totalZipCodes: 25,
    population: "967,000+",
    specialties: ["Senior Care", "Post-Hospital Care", "Chronic Disease Management"],
  },
  {
    county: "Montgomery County",
    cities: 1,
    totalZipCodes: 7,
    population: "200,000+",
    specialties: ["Multilingual Services", "Cultural Competency", "Advanced Care"],
  },
];
