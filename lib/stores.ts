/* Real stockists, from the Minecraft stockist export (1 Sep – 5 Dec 2026). Pins are placed at the postcode centre; street addresses were not in the export. Owner names removed; the export has no shop names, so only Paro International and Southend General Express (business names) keep a name. Replace "Minecraft stockist" with real shop names when known. */
export type Store = { id: number; name: string; area: string; city: string; postcode: string; lat: number; lng: number };

export const stores: Store[] = [
  { id: 1, name: "Minecraft stockist", city: "Llanelli", postcode: "SA14 8PW", lat: 51.69066, lng: -4.1389, area: "Dafen and Felinfoel" },
  { id: 2, name: "Minecraft stockist", city: "Swansea", postcode: "SA3 4AR", lat: 51.57557, lng: -3.99945, area: "Mumbles" },
  { id: 3, name: "Minecraft stockist", city: "Greenford", postcode: "UB6 9RS", lat: 51.53256, lng: -0.36843, area: "Greenford Broadway" },
  { id: 4, name: "Minecraft stockist", city: "Swansea", postcode: "SA5 5PY", lat: 51.65633, lng: -3.98024, area: "Penderry" },
  { id: 5, name: "Minecraft stockist", city: "Brynaman", postcode: "SA18 1TF", lat: 51.80505, lng: -3.87533, area: "Gwaun-Cae-Gurwen and Lower Brynamman" },
  { id: 6, name: "Minecraft stockist", city: "London", postcode: "W5 5AH", lat: 51.51258, lng: -0.30674, area: "Ealing Broadway" },
  { id: 7, name: "Minecraft stockist", city: "Thornton Heath", postcode: "CR7 8LW", lat: 51.40195, lng: -0.09999, area: "Thornton Heath" },
  { id: 8, name: "Minecraft stockist", city: "Pontarddulais", postcode: "SA4 8SZ", lat: 51.71509, lng: -4.04322, area: "Pontarddulais" },
  { id: 9, name: "Minecraft stockist", city: "Swansea", postcode: "SA6 8AL", lat: 51.66625, lng: -3.92504, area: "Morriston" },
  { id: 10, name: "Minecraft stockist", city: "London", postcode: "SE26 4QD", lat: 51.42842, lng: -0.05699, area: "Sydenham" },
  { id: 11, name: "Minecraft stockist", city: "Swansea", postcode: "SA1 6HW", lat: 51.62444, lng: -3.9523, area: "Castle" },
  { id: 12, name: "Southend General Express", city: "London", postcode: "SE6 3ND", lat: 51.42722, lng: -0.03014, area: "Bellingham" },
  { id: 13, name: "Minecraft stockist", city: "Swansea", postcode: "SA1 6LA", lat: 51.62664, lng: -3.96047, area: "Townhill" },
  { id: 14, name: "Minecraft stockist", city: "Neath", postcode: "SA11 1RS", lat: 51.66423, lng: -3.80583, area: "Neath North" },
  { id: 15, name: "Minecraft stockist", city: "London", postcode: "SW16 5PR", lat: 51.41158, lng: -0.12417, area: "Norbury & Pollards Hill" },
  { id: 16, name: "Minecraft stockist", city: "London", postcode: "SE26 5EX", lat: 51.4265, lng: -0.05267, area: "Sydenham" },
  { id: 17, name: "Minecraft stockist", city: "Neath", postcode: "SA10 6AB", lat: 51.65747, lng: -3.843, area: "Coedffranc Central" },
  { id: 18, name: "Minecraft stockist", city: "Neath", postcode: "SA10 6EP", lat: 51.66122, lng: -3.84259, area: "Coedffranc Central" },
  { id: 19, name: "Minecraft stockist", city: "Swansea", postcode: "SA1 2QA", lat: 51.64054, lng: -3.94329, area: "Landore" },
  { id: 20, name: "Minecraft stockist", city: "London", postcode: "SE26 5QF", lat: 51.42594, lng: -0.05174, area: "Sydenham" },
  { id: 21, name: "Minecraft stockist", city: "Swansea", postcode: "SA1 6JZ", lat: 51.62553, lng: -3.95934, area: "Townhill" },
  { id: 22, name: "Paro International", city: "London", postcode: "SE26 4QJ", lat: 51.43156, lng: -0.05982, area: "Forest Hill" },
  { id: 23, name: "Minecraft stockist", city: "Swansea", postcode: "SA1 3UD", lat: 51.61443, lng: -3.95359, area: "Castle" },
  { id: 24, name: "Minecraft stockist", city: "Swansea", postcode: "SA2 0HS", lat: 51.61591, lng: -3.97003, area: "Uplands" },
  { id: 25, name: "Minecraft stockist", city: "Swansea", postcode: "SA3 5JD", lat: 51.58669, lng: -4.00107, area: "West Cross" },
  { id: 26, name: "Minecraft stockist", city: "Swansea", postcode: "SA1 6PA", lat: 51.63157, lng: -3.95107, area: "Townhill" },
  { id: 27, name: "Minecraft stockist", city: "Swansea", postcode: "SA6 5LW", lat: 51.69634, lng: -3.89064, area: "Clydach" },
  { id: 28, name: "Minecraft stockist", city: "Swansea", postcode: "SA6 6JQ", lat: 51.67443, lng: -3.92688, area: "Morriston" },
  { id: 29, name: "Minecraft stockist", city: "Swansea", postcode: "SA1 4JE", lat: 51.61618, lng: -3.95844, area: "Uplands" },
  { id: 30, name: "Minecraft stockist", city: "Llanelli", postcode: "SA15 1TA", lat: 51.68043, lng: -4.15644, area: "Bigyn" },
  { id: 31, name: "Minecraft stockist", city: "Hounslow", postcode: "TW4 7HT", lat: 51.47361, lng: -0.38941, area: "Hounslow West" },
  { id: 32, name: "Minecraft stockist", city: "Swansea", postcode: "SA4 9EJ", lat: 51.68625, lng: -4.01177, area: "Pontlliw and Tircoed" },
  { id: 33, name: "Minecraft stockist", city: "Greenford", postcode: "UB6 8SQ", lat: 51.52823, lng: -0.35163, area: "Central Greenford" },
  { id: 34, name: "Minecraft stockist", city: "Southall", postcode: "UB1 2LL", lat: 51.53049, lng: -0.36809, area: "Lady Margaret" },
  { id: 35, name: "Minecraft stockist", city: "Swansea", postcode: "SA1 6JQ", lat: 51.62402, lng: -3.95112, area: "Castle" },
  { id: 36, name: "Minecraft stockist", city: "Swansea", postcode: "SA2 0UU", lat: 51.62686, lng: -3.97235, area: "Townhill" },
  { id: 37, name: "Minecraft stockist", city: "Swansea", postcode: "SA4 9AB", lat: 51.6706, lng: -4.00914, area: "Penllergaer" },
  { id: 38, name: "Minecraft stockist", city: "Swansea", postcode: "SA5 4SX", lat: 51.63959, lng: -4.01566, area: "Waunarlwydd" },
  { id: 39, name: "Minecraft stockist", city: "Swansea", postcode: "SA6 6NB", lat: 51.67717, lng: -3.91799, area: "Morriston" },
];

/** Opens turn-by-turn directions in Google Maps (app on mobile, web on desktop). */
export function directionsUrl(s: Store) {
  return `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}&travelmode=driving`;
}
