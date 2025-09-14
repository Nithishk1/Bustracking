import { useState, useEffect } from "react";
import Select from "react-select";
// import { getDatabase, ref, onValue } from "firebase/database";
// import { getApps, getApp } from "firebase/app";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import RoutingMachine from "./RoutingMachine";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase"; 

//  Icons
const busIcon = new L.Icon({
  iconUrl: "/schoolbusicon.png",
  iconSize: [40, 40],
});
const userIcon = new L.Icon({
  iconUrl: "/location1.png",
  iconSize: [35, 35],
});

const startIcon = new L.Icon({
  iconUrl: "/location2.png", // source icon in public folder
  iconSize: [35, 35],
});

const endIcon = new L.Icon({
  iconUrl: "/education.png", // destination icon in public folder
  iconSize: [35, 35],
});

//  Routes data
const routes = {
  "Route 1 (Tambaram → College)": {
    busId: "bus1",
    stops: [
      { name: "Tambaram", coords: [12.9229, 80.1275] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 2 (Velachery → College)": {
    busId: "bus2",
    stops: [
      { name: "Velachery", coords: [12.9791, 80.2213] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 3 (Guindy → College)": {
    busId: "bus3",
    stops: [
      { name: "Guindy", coords: [13.0101, 80.2124] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 4 (Adyar → College)": {
    busId: "bus4",
    stops: [
      { name: "Adyar", coords: [13.0067, 80.2570] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 5 (Thiruvanmiyur → College)": {
    busId: "bus5",
    stops: [
      { name: "Thiruvanmiyur", coords: [12.9869, 80.2591] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 6 (Medavakkam → College)": {
    busId: "bus6",
    stops: [
      { name: "Medavakkam", coords: [12.9182, 80.1882] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 7 (Sholinganallur → College)": {
    busId: "bus7",
    stops: [
      { name: "Sholinganallur", coords: [12.9070, 80.2275] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 8 (Pallavaram → College)": {
    busId: "bus8",
    stops: [
      { name: "Pallavaram", coords: [12.9671, 80.1509] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 9 (Chromepet → College)": {
    busId: "bus9",
    stops: [
      { name: "Chromepet", coords: [12.9508, 80.1440] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 10 (Perungalathur → College)": {
    busId: "bus10",
    stops: [
      { name: "Perungalathur", coords: [12.9180, 80.0940] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 11 (T. Nagar → College)": {
    busId: "bus11",
    stops: [
      { name: "T. Nagar", coords: [13.0418, 80.2337] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 12 (Saidapet → College)": {
    busId: "bus12",
    stops: [
      { name: "Saidapet", coords: [13.0214, 80.2209] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 13 (Egmore → College)": {
    busId: "bus13",
    stops: [
      { name: "Egmore", coords: [13.0732, 80.2606] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 14 (Central → College)": {
    busId: "bus14",
    stops: [
      { name: "Chennai Central", coords: [13.0827, 80.2707] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 15 (Avadi → College)": {
    busId: "bus15",
    stops: [
      { name: "Avadi", coords: [13.1143, 80.1098] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 16 (Ambattur → College)": {
    busId: "bus16",
    stops: [
      { name: "Ambattur", coords: [13.1143, 80.1548] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 17 (Porur → College)": {
    busId: "bus17",
    stops: [
      { name: "Porur", coords: [13.0418, 80.1548] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 18 (OMR Navalur → College)": {
    busId: "bus18",
    stops: [
      { name: "Navalur", coords: [12.8485, 80.2270] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 19 (Guduvanchery → College)": {
    busId: "bus19",
    stops: [
      { name: "Guduvanchery", coords: [12.8435, 80.0602] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
  "Route 20 (Sriperumbudur → College)": {
    busId: "bus20",
    stops: [
      { name: "Sriperumbudur", coords: [12.9675, 79.9455] },
      { name: "T. J Institute of Technology", coords: [12.923173100661986, 80.22306919048204] },
    ],
  },
};

//  Select options
const buses = Object.keys(routes).map((route) => ({
  label: route,
  value: route,
  ...routes[route],
}));

const Service = () => {
  const [selectedBus, setSelectedBus] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [driverLocation, setDriverLocation] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [busStatus, setBusStatus] = useState(null);

  //  Watch selected bus in Firebase
  useEffect(() => {
    if (!selectedBus) return;
    const routeData = routes[selectedBus.value];
    if (!routeData?.busId) {
      console.error("No busId for this route");
      return;
    }
    const busRef = ref(db, "buses/" + routeData.busId);
    const unsubscribe = onValue(busRef, (snapshot) => {
      if (snapshot.exists()) {
        setDriverLocation(snapshot.val());
        setBusStatus("running");
      } else {
        setDriverLocation(null);
        setBusStatus("not_running");
      }
    });
    return () => unsubscribe();
  }, [selectedBus]);

  //  Start tracking user location
  useEffect(() => {
    if (!tracking) return;
    if (navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        (err) => console.error("User location error:", err),
        { enableHighAccuracy: true, maximumAge: 0 }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, [tracking]);

  return (
    //  <div className="flex flex-col items-center min-h-screen px-4 py-8 bg-gradient-to-b from-blue-50 to-blue-100">

   <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
  {/* Background */}
  <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: "url('/clgbus3.webp')" }}
  ></div>

  {/* Dark overlay + content container */}
  <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-4 pt-24 pb-5">
    <h1 className="text-3xl md:text-4xl font-bold text-center pb-5 text-amber-100
                  transform -translate-y-10 opacity-0
                  animate-slide-in
                  drop-shadow-lg">
      College Bus Tracking
    </h1>
   

      {/* Select Bus Route */}
      <div className="w-full max-w-md mb-6">
        <Select
          options={buses}
          value={selectedBus}
          onChange={(bus) => {
            setSelectedBus(bus);
            setSelectedRoute(bus.value);
            setIsPopupOpen(true);
            setTracking(true);
          }}
          isClearable
          placeholder="Search and select a bus route..."
          className="text-sm"
        />
      </div>

      {/* Bus Table */}
      <div className="w-full max-w-4xl overflow-x-auto shadow-lg rounded-xl bg-white">
        <table className="w-full table-auto border-collapse">
          <thead className="bg-blue-200">
            <tr>
              <th className="px-4 py-2 border text-left">Route Name</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {buses.map((bus, idx) => (
              <tr key={idx} className="hover:bg-blue-50 text-center">
                <td className="border px-4 py-2">{bus.label}</td>
                <td className="border px-4 py-2">
                  <button
                    className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-500 transition"
                    onClick={() => {
                      setSelectedBus(bus);
                      setSelectedRoute(bus.value);
                      setIsPopupOpen(true);
                      setTracking(true);
                    }}
                  >
                    Show Tracking
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Popup Map */}
      {isPopupOpen && selectedBus && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
          <div className="bg-white rounded-xl shadow-xl w-[95%] max-w-3xl p-6 relative">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Tracking: {selectedBus.label}</h2>
            <MapContainer
              center={selectedBus.stops[0].coords}
              zoom={13}
              style={{ height: "400px", width: "100%" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <RoutingMachine stops={selectedBus.stops.map((s) => s.coords)} />
              <Marker position={selectedBus.stops[0].coords} icon={startIcon}>
                <Popup>🚩 {selectedBus.stops[0].name}</Popup>
              </Marker>
              <Marker position={selectedBus.stops[selectedBus.stops.length - 1].coords} icon={endIcon}>
                <Popup>🏁 {selectedBus.stops[selectedBus.stops.length - 1].name}</Popup>
              </Marker>
              {driverLocation && <Marker position={[driverLocation.lat, driverLocation.lng]} icon={busIcon}><Popup>🚌 Driver Location</Popup></Marker>}
              {userLocation && <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}><Popup>📍 Your Location</Popup></Marker>}
            </MapContainer>

            {busStatus === "not_running" && (
              <div className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg">❌ Bus not running for this route</div>
            )}

            <button
              className="mt-4 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-500 transition"
              onClick={() => {
                setIsPopupOpen(false);
                setTracking(false);
                setDriverLocation(null);
                setUserLocation(null);
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
      
    </div>
    <style>{`
        @keyframes slide-in {
          0% { transform: translateY(-40px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-in { animation: slide-in 1s ease-out forwards; }
      `}</style>
    
    </div>
  );
};

export default Service;

 