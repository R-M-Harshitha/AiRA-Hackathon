const axios = require('axios');

async function checkLocationExists(location) {
  try {
    const query = encodeURIComponent(location + ', India');
    const response = await axios.get(`https://api.openrouteservice.org/geocode/search?api_key=${ORS_API_KEY}&text=${query}`);
    if (response.data && response.data.features && response.data.features.length > 0) {
      const coords = response.data.features[0].geometry.coordinates; // [lon, lat]
      return {
        lat: coords[1],
        lon: coords[0]
      };
    }
    return null;
  } catch (error) {
    console.error('Geocoding error:', error.message);
    return null; 
  }
}

const ORS_API_KEY = "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjdmMzgyZTYwZjg5NzRiMTA4NWUxYTViZTk5YmFjZWY2IiwiaCI6Im11cm11cjY0In0=";
async function fetchORSRoute(lon1, lat1, lon2, lat2) {
  try {
    const url = `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${ORS_API_KEY}&start=${lon1},${lat1}&end=${lon2},${lat2}&radiuses=20000|20000`;
    const response = await axios.get(url);
    if (response.data && response.data.features && response.data.features.length > 0) {
      const summary = response.data.features[0].properties.summary;
      return { distanceKm: Math.floor(summary.distance / 1000), durationHrs: Math.ceil(summary.duration / 3600) };
    }
    return { distanceKm: 0, durationHrs: 0 };
  } catch (error) {
    if (error.response) console.error('ORS API Error:', error.response.status, error.response.data);
    else console.error('ORS API Error:', error.message);
    return { distanceKm: 0, durationHrs: 0 };
  }
}

async function test() {
    const src = await checkLocationExists("ballari");
    const dest = await checkLocationExists("sullia");
    const hub = await checkLocationExists("Mangalore");
    console.log("Ballari:", src);
    console.log("Mangalore:", hub);
    console.log("Sullia:", dest);

    const leg1 = await fetchORSRoute(src.lon, src.lat, hub.lon, hub.lat);
    console.log("Leg1 (Ballari->Mangalore):", leg1);
    
    await new Promise(r => setTimeout(r, 1000));
    
    const leg2 = await fetchORSRoute(hub.lon, hub.lat, dest.lon, dest.lat);
    console.log("Leg2 (Mangalore->Sullia):", leg2);
}
test();
