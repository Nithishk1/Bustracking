
import { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import Select from "react-select"
import {ref, remove, set, onValue } from "firebase/database";
import RoutingMachine from "./RoutingMachine";
import { db } from "../firebase"; 

// Custom Icons
const startStopIcon = new L.Icon({ iconUrl: "/location2.png", iconSize: [40, 40] });
const midStopIcon = new L.Icon({ iconUrl: "/location2.png", iconSize: [40, 40] });
const endStopIcon = new L.Icon({ iconUrl: "/education.png", iconSize: [40, 40] });
const driverIcon = new L.Icon({ iconUrl: "/schoolbusicon.png", iconSize: [40, 40] });

// Bus Routes (with busId)
const busRoutes ={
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




//  Live Bus Tracking Component
const BusTracking = () => {
  const [position, setPosition] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [buses, setBuses] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(Object.keys(busRoutes)[0]);
  const [selectedBus, setSelectedBus] = useState(busRoutes[Object.keys(busRoutes)[0]].busId);

  let watchId = useRef(null);

  //  Start Tracking (Driver's Location)
  const startTracking = () => {
    setTracking(true);
    if (navigator.geolocation) {
      watchId.current = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const newPosition = [latitude, longitude];
          setPosition(newPosition);

          //  Save live location to Firebase for this bus
          set(ref(db, `buses/${selectedBus}`), {
            lat: latitude,
            lng: longitude,
            timestamp: Date.now(),
          })
            .then(() => console.log(`✅ ${selectedBus} location saved`))
            .catch((err) => console.error("❌ Firebase write error:", err));
        },
        (error) => {
          console.error("Error tracking location:", error);
          alert("Unable to access location.");
        },
        { enableHighAccuracy: true }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  //  Stop Tracking
  const stopTracking = () => {
    if (navigator.geolocation && watchId.current) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }

    //  Remove location from Firebase
    const locationRef = ref(db, `buses/${selectedBus}`);
    remove(locationRef)
      .then(() => console.log(`🗑 ${selectedBus} location removed`))
      .catch((error) => console.error("Error removing location:", error));

    setTracking(false);
  };

  //  Fetch Real-Time Bus Locations
  useEffect(() => {
    const busesRef = ref(db, "buses");
    onValue(busesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const busList = Object.keys(data).map((key) => ({
          id: key,
          position: [data[key].lat, data[key].lng],
        }));
        setBuses(busList);
      }
    });
  }, []);

  //  Update selectedBus when route changes
  useEffect(() => {
    if (busRoutes[selectedRoute]) {
      setSelectedBus(busRoutes[selectedRoute].busId);
    }
  }, [selectedRoute]);

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 px-4 py-8">

      <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: "url('/clgbus3.webp')" }}
  ></div>
    <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-4 ">
     <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-8 
                  text-amber-100
                  transform -translate-y-10 opacity-0
                  animate-slide-in
                  drop-shadow-lg">
       T. J Institute of Technology Bus Tracking
    </h1>


      {/* Route Selection */}
      <div className="w-full max-w-md bg-white p-4 rounded-xl shadow-md mb-6">
      <label className="block text-gray-700 font-semibold mb-2">Select Route:</label>
      <Select
        options={Object.keys(busRoutes).map((route) => ({
          label: route,
          value: route,
        }))}
        value={{ label: selectedRoute, value: selectedRoute }}
        onChange={(option) => setSelectedRoute(option.value)}
        menuPlacement="bottom"  // <- this forces dropdown to open below
        placeholder="Select a route"
      />
    </div>

      {/* Map */}
      {tracking && position && (
        <div className="w-full max-w-5xl h-[450px] rounded-xl shadow-lg overflow-hidden mb-6">
          <MapContainer center={position} zoom={13} className="w-full h-full">
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <RoutingMachine stops={busRoutes[selectedRoute].stops.map((stop) => stop.coords)} />

            {busRoutes[selectedRoute].stops.map((stop, index) => {
              const isFirst = index === 0;
              const isLast = index === busRoutes[selectedRoute].stops.length - 1;
              let iconToUse = midStopIcon;
              if (isFirst) iconToUse = startStopIcon;
              if (isLast) iconToUse = endStopIcon;
              return (
                <Marker key={index} position={stop.coords} icon={iconToUse}>
                  <Popup>{stop.name}</Popup>
                </Marker>
              );
            })}

            {position && (
              <Marker position={position} icon={driverIcon}>
                <Popup>Your Current Location</Popup>
              </Marker>
            )}
          </MapContainer>
        </div>
      )}

      {/* Tracking Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={tracking ? stopTracking : startTracking}
          className={`px-6 py-2 rounded-lg font-semibold text-white transition ${
            tracking ? "bg-red-600 hover:bg-red-500" : "bg-green-600 hover:bg-green-500"
          }`}
        >
          {tracking ? "Stop Tracking" : "Start Tracking"}
        </button>
      </div>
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

export default BusTracking;
