export type Alert = {
  id: number
  type: "Lightning" | "Flood"
  severity: "Severe" | "Moderate" | "Advisory"
  location: string
  locationHi: string
  distance: string
  time: string
  timeHi: string
  description: string
  descriptionHi: string
  action: string
  actionHi: string
  lat: number
  lng: number
}

export const alerts: Alert[] = [
  { id: 1, type: "Lightning", severity: "Severe", location: "Huzur, Bhopal", locationHi: "हुज़ूर, भोपाल", distance: "4.2 km", time: "8 min ago", timeHi: "8 मिनट पहले", description: "Demo thunderstorm activity moving east across Huzur. Lightning is possible within 10 km.", descriptionHi: "डेमो: हुज़ूर क्षेत्र में पूर्व की ओर बढ़ते तूफ़ान का संकेत। 10 किमी के दायरे में बिजली गिर सकती है।", action: "Move indoors now. Stay away from windows and avoid handling electrical appliances.", actionHi: "अभी सुरक्षित इमारत के अंदर जाएँ। खिड़कियों से दूर रहें और बिजली के उपकरण न छुएँ।", lat: 23.2599, lng: 77.4126 },
  { id: 2, type: "Flood", severity: "Severe", location: "Bairagarh, Bhopal", locationHi: "बैरागढ़, भोपाल", distance: "7.8 km", time: "18 min ago", timeHi: "18 मिनट पहले", description: "Demo water-level advisory near a low-lying Kolar River approach. Conditions may change quickly.", descriptionHi: "डेमो: कोलार नदी के निचले इलाके के पास जलस्तर संबंधी सलाह। स्थिति जल्दी बदल सकती है।", action: "Avoid riverbanks and low-lying roads. Move to higher ground if water rises.", actionHi: "नदी किनारे और निचली सड़कों से दूर रहें। पानी बढ़ने पर ऊँची जगह जाएँ।", lat: 23.2862, lng: 77.3378 },
  { id: 3, type: "Lightning", severity: "Moderate", location: "Kolar Road, Bhopal", locationHi: "कोलार रोड, भोपाल", distance: "9.1 km", time: "26 min ago", timeHi: "26 मिनट पहले", description: "Demo report of isolated lightning in the wider Kolar area.", descriptionHi: "डेमो: कोलार क्षेत्र में कुछ स्थानों पर बिजली गिरने की सूचना।", action: "Postpone outdoor activities and take shelter in a substantial enclosed building.", actionHi: "बाहरी गतिविधियाँ टालें और किसी मज़बूत बंद इमारत में शरण लें।", lat: 23.1645, lng: 77.4305 },
  { id: 4, type: "Flood", severity: "Moderate", location: "Kerwa Dam approach", locationHi: "केरवा बाँध मार्ग", distance: "12 km", time: "42 min ago", timeHi: "42 मिनट पहले", description: "Demo advisory for increased runoff near the Kerwa catchment after rainfall.", descriptionHi: "डेमो: बारिश के बाद केरवा जलग्रहण क्षेत्र में बहाव बढ़ने की सलाह।", action: "Never cross flooded roads or streams. Follow local authority instructions.", actionHi: "पानी भरी सड़क या नाला पार न करें। स्थानीय प्रशासन के निर्देश मानें।", lat: 23.178, lng: 77.345 },
  { id: 5, type: "Lightning", severity: "Advisory", location: "MP Nagar, Bhopal", locationHi: "एमपी नगर, भोपाल", distance: "2.6 km", time: "1 hr ago", timeHi: "1 घंटा पहले", description: "Demo advisory: weather conditions may support thunderstorms later today.", descriptionHi: "डेमो सलाह: आज बाद में तूफ़ान की स्थिति बन सकती है।", action: "Monitor official weather updates and plan outdoor travel accordingly.", actionHi: "आधिकारिक मौसम अपडेट देखते रहें और उसी अनुसार बाहर जाने की योजना बनाएँ।", lat: 23.233, lng: 77.434 },
  { id: 6, type: "Flood", severity: "Advisory", location: "Vidisha Road, Bhopal district", locationHi: "विदिशा रोड, भोपाल ज़िला", distance: "19 km", time: "1 hr ago", timeHi: "1 घंटा पहले", description: "Demo watch for water accumulation in low-lying areas during heavy rain.", descriptionHi: "डेमो निगरानी: तेज़ बारिश में निचले इलाकों में पानी जमा हो सकता है।", action: "Use an alternate route if water covers the road. Never drive through floodwater.", actionHi: "सड़क पर पानी हो तो दूसरा रास्ता लें। बाढ़ के पानी में वाहन न चलाएँ।", lat: 23.31, lng: 77.56 },
]
