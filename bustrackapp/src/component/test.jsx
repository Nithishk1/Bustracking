// import { useState, useEffect, useCallback } from "react";
// import BusTracking from "./BusTracking";
// import { debounce } from "lodash";
// import Select from "react-select";

// const Service = () => {
//   const [isPopupOpen, setIsPopupOpen] = useState(false);
//   const [selectedBus, setSelectedBus] = useState(null);
//   const [selectedRoute, setSelectedRoute] = useState("");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filteredBuses, setFilteredBuses] = useState([]);

//   const buses = Object.keys({
//     "Route 1 (Tiruvarur → College)": [
//       { name: "Tiruvarur", coords: [10.7724, 79.6368] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 2 (Koradacheri → College)": [
//       { name: "Koradacheri", coords: [10.7926, 79.5856] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 3 (Alangudi → College)": [
//       { name: "Alangudi", coords: [10.785, 79.4947] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 4 (Valangaiman → College)": [
//       { name: "Valangaiman", coords: [10.8783, 79.3913] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 5 (Kumbakonam → College)": [
//       { name: "Kumbakonam", coords: [10.96, 79.3766] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 6 (Papanasam → College)": [
//       { name: "Papanasam", coords: [10.9274, 79.2792] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 7 (Ayyampettai → College)": [
//       { name: "Ayyampettai", coords: [10.9005, 79.2205] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 8 (Thiruvaiyaru → College)": [
//       { name: "Thiruvaiyaru", coords: [10.8898, 79.1174] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 9 (Thanjavur → College)": [
//       { name: "Thanjavur", coords: [10.7867, 79.1378] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 10 (Budalur → College)": [
//       { name: "Budalur", coords: [10.796669434705109, 78.97643739335378] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 11 (Thirukkattuppalli → College)": [
//       { name: "Thirukkattuppalli", coords: [10.8322, 78.9511] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 12 (Nanchikottai → College)": [
//       { name: "Nanchikottai", coords: [10.7533, 79.0911] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 13 (Orathanadu → College)": [
//       { name: "Orathanadu", coords: [10.6235, 79.1861] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 14 (Ponnappur → College)": [
//       { name: "Ponnappur", coords: [10.679, 79.1765] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 15 (Vaduvoor → College)": [
//       { name: "Vaduvoor", coords: [10.7031, 79.2315] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 16 (Mannargudi → College)": [
//       { name: "Mannargudi", coords: [10.6662, 79.4505] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 17 (Ammapettai → College)": [
//       { name: "Ammapettai", coords: [10.7704, 79.2636] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 18 (New Route 1 → College)": [
//       { name: "New Route 1", coords: [10.752, 79.28] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 19 (New Route 2 → College)": [
//       { name: "New Route 2", coords: [10.7805, 79.4] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//     "Route 20 (New Route 3 → College)": [
//       { name: "New Route 3", coords: [10.76, 79.35] },
//       {
//         name: "A.V.V.M Sri Pushpam College",
//         coords: [10.77304141593025, 79.24325718080725],
//       },
//     ],
//   }).map((route) => ({ label: route, value: route }));

//   useEffect(() => {
//     setFilteredBuses(buses);
//   }, []);

//   const debouncedSearch = useCallback(
//     debounce((value) => {
//       if (!value) {
//         setFilteredBuses(buses);
//       } else {
//         setFilteredBuses(
//           buses.filter(({ label }) =>
//             label.toLowerCase().includes(value.toLowerCase())
//           )
//         );
//       }
//     }, 300),
//     [buses]
//   );

//   // const handleChange = (selectedOption) => {
//   //   setSelectedRoute(selectedOption);
//   //   onSelectRoute(selectedOption ? selectedOption.value : null);
//   // };
//   const handleSearch = (selectedOption) => {
//     setSearchTerm(selectedOption?.label || "");
//     setSelectedRoute(selectedOption);
//     debouncedSearch(selectedOption?.label || "");
//   };

//   const openPopup = (busRoute) => {
//     setSelectedBus(busRoute);
//     setSelectedRoute(busRoute);
//     setIsPopupOpen(true);
//   };

//   return (
//     // <div className="px-4 w-full flex flex-col items-center">
//     <div
//       className="px-4 w-full flex flex-col items-center min-h-screen bg-cover bg-center bg-no-repeat  relative"
//       // className="px-4 w-full flex flex-col items-center"
//       style={{
//         backgroundImage: "url('/bus.jpg')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundRepeat: "no-repeat",
//         // filter: "brightness(50%)",
//       }}
//     >
//       <h1 className="text-3xl font-bold text-center pt-5 underline">
//         Bus Tracking
//       </h1>

//       <div className="bg-blue-200 mt-5 h-10 w-full max-w-lg flex items-center justify-center rounded-lg shadow-md">
//         <h2 className="text-2xl font-bold">Buses</h2>
//       </div>

//       {/* Search Input */}
//       <div className="mt-4 w-full max-w-md">
//         <Select
//           options={buses}
//           value={buses.find((bus) => bus.value === selectedRoute) || null} // Find correct object
//           onChange={handleSearch}
//           isClearable
//           placeholder="Search and select a bus route..."
//         />
//       </div>

//       {/* Bus Table */}
//       <div className="overflow-x-auto w-full max-w-4xl mt-4">
//         <table className="w-full border-collapse border border-gray-300 text-sm md:text-base">
//           <thead>
//             <tr className="bg-gray-200">
//               <th className="border border-gray-300 px-4 py-2">Route Name</th>
//               {/* <th className="border border-gray-300 px-4 py-2">Stops</th> */}
//               <th className="border border-gray-300 px-4 py-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredBuses.length > 0 ? (
//               filteredBuses.map(({ label }, index) => (
//                 <tr key={index} className="bg-green-500 text-white text-center">
//                   <td className="border border-green-600 px-4 py-2">{label}</td>
//                   <td className="border border-green-600 px-4 py-2">
//                     <button
//                       className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-500 transition"
//                       onClick={() => openPopup(label)}
//                     >
//                       Show Tracking
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan="2"
//                   className="text-center py-4 text-red-500 font-semibold"
//                 >
//                   No buses found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Pop-up for Bus Tracking */}
//       {isPopupOpen && selectedBus && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center">
//             <h2 className="text-xl font-bold mb-4 text-gray-800">
//               Tracking: {selectedBus}
//             </h2>

//             <BusTracking selectedRoute={selectedRoute} />
//             <button
//               className="mt-4 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-500 transition"
//               onClick={() => setIsPopupOpen(false)}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Service;


import { useState, useEffect, useCallback } from "react";
import { debounce } from "lodash";
import Select from "react-select";
import { getDatabase, ref, onValue } from "firebase/database";
import { getApps, getApp } from "firebase/app";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import RoutingMachine from "./RoutingMachine";

// ✅ Reuse the Firebase app initialized in BusTracking.js
const app = getApps().length ? getApp() : null;
const db = getDatabase(app);

const busIcon = L.icon({
  iconUrl: "schoolbusicon.png",  // 🚌 path from public/icons/
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
});

const userIcon = L.icon({
  iconUrl: "location1.png", // 👤 path from public/icons/
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35],
});

const Service = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBuses, setFilteredBuses] = useState([]);
  const [tracking, setTracking] = useState(false);

  const [driverLocation, setDriverLocation] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // Routes list
  const routes = {
  "Route 1 (Tambaram → College)": {
    busId: "bus1",
    stops: [
      { name: "Tambaram", coords: [12.9229, 80.1275] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 2 (Velachery → College)": {
    busId: "bus2",
    stops: [
      { name: "Velachery", coords: [12.9791, 80.2213] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 3 (Guindy → College)": {
    busId: "bus3",
    stops: [
      { name: "Guindy", coords: [13.0101, 80.2124] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 4 (Adyar → College)": {
    busId: "bus4",
    stops: [
      { name: "Adyar", coords: [13.0067, 80.2570] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 5 (Thiruvanmiyur → College)": {
    busId: "bus5",
    stops: [
      { name: "Thiruvanmiyur", coords: [12.9869, 80.2591] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 6 (Medavakkam → College)": {
    busId: "bus6",
    stops: [
      { name: "Medavakkam", coords: [12.9182, 80.1882] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 7 (Sholinganallur → College)": {
    busId: "bus7",
    stops: [
      { name: "Sholinganallur", coords: [12.9070, 80.2275] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 8 (Pallavaram → College)": {
    busId: "bus8",
    stops: [
      { name: "Pallavaram", coords: [12.9671, 80.1509] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 9 (Chromepet → College)": {
    busId: "bus9",
    stops: [
      { name: "Chromepet", coords: [12.9508, 80.1440] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 10 (Perungalathur → College)": {
    busId: "bus10",
    stops: [
      { name: "Perungalathur", coords: [12.9180, 80.0940] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 11 (T. Nagar → College)": {
    busId: "bus11",
    stops: [
      { name: "T. Nagar", coords: [13.0418, 80.2337] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 12 (Saidapet → College)": {
    busId: "bus12",
    stops: [
      { name: "Saidapet", coords: [13.0214, 80.2209] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 13 (Egmore → College)": {
    busId: "bus13",
    stops: [
      { name: "Egmore", coords: [13.0732, 80.2606] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 14 (Central → College)": {
    busId: "bus14",
    stops: [
      { name: "Chennai Central", coords: [13.0827, 80.2707] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 15 (Avadi → College)": {
    busId: "bus15",
    stops: [
      { name: "Avadi", coords: [13.1143, 80.1098] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 16 (Ambattur → College)": {
    busId: "bus16",
    stops: [
      { name: "Ambattur", coords: [13.1143, 80.1548] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 17 (Porur → College)": {
    busId: "bus17",
    stops: [
      { name: "Porur", coords: [13.0418, 80.1548] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 18 (OMR Navalur → College)": {
    busId: "bus18",
    stops: [
      { name: "Navalur", coords: [12.8485, 80.2270] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 19 (Guduvanchery → College)": {
    busId: "bus19",
    stops: [
      { name: "Guduvanchery", coords: [12.8435, 80.0602] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
  "Route 20 (Sriperumbudur → College)": {
    busId: "bus20",
    stops: [
      { name: "Sriperumbudur", coords: [12.9675, 79.9455] },
      { name: "T. J Institute of Technology", coords: [12.9051, 80.2279] },
    ],
  },
};


const buses = Object.keys(routes).map((route) => ({
  label: route,
  value: route,
  ...routes[route],   // adds busId and stops
}));


  useEffect(() => {
    setFilteredBuses(buses);
  }, []);

  const debouncedSearch = useCallback(
    debounce((value) => {
      if (!value) {
        setFilteredBuses(buses);
      } else {
        setFilteredBuses(
          buses.filter(({ label }) =>
            label.toLowerCase().includes(value.toLowerCase())
          )
        );
      }
    }, 300),
    [buses]
  );

  const handleSearch = (selectedOption) => {
    setSearchTerm(selectedOption?.label || "");
    setSelectedRoute(selectedOption);
    debouncedSearch(selectedOption?.label || "");
  };

  const openPopup = (bus) => {
  setSelectedBus(bus);
  setSelectedRoute(bus.value);
  setIsPopupOpen(true);
};


  // ✅ Start tracking function
// New state for bus status
const [busStatus, setBusStatus] = useState(null);

// ✅ Start tracking function
const startTracking = () => {
  if (!selectedBus) return;

  setTracking(true);

  const routeData = routes[selectedBus];
  if (!routeData?.busId) {
    console.error("No busId for this route");
    return;
  }

  const busRef = ref(db, "buses/" + routeData.busId);

  onValue(busRef, (snapshot) => {
    if (snapshot.exists()) {
      setDriverLocation(snapshot.val());
      setBusStatus("running");
    } else {
      setDriverLocation(null);
      setBusStatus("not_running");
    }
  });

  // ✅ User location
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
};


  return (
    <div
      className="px-4 w-full flex flex-col items-center min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/bus.jpg')" }}
    >
      <h1 className="text-3xl font-bold text-center pt-5 underline">
        Bus Tracking
      </h1>

      {/* Search Input */}
      <div className="mt-4 w-full max-w-md">
        <Select
          options={buses}
          value={buses.find((bus) => bus.value === selectedRoute) || null}
          onChange={handleSearch}
          isClearable
          placeholder="Search and select a bus route..."
        />
      </div>

      {/* Bus Table */}
      <div className="overflow-x-auto w-full max-w-4xl mt-4">
        <table className="w-full border-collapse border border-gray-300 text-sm md:text-base">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2">Route Name</th>
              <th className="border border-gray-300 px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBuses.length > 0 ? (
             filteredBuses.map((bus, index) => (
              <tr key={index} className="bg-green-500 text-white text-center">
                <td className="border border-green-600 px-4 py-2">{bus.label}</td>
                <td className="border border-green-600 px-4 py-2">
                  <button
                    className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-500 transition"
                    onClick={() => openPopup(bus)}
                  >
                    Show Tracking
                  </button>
                </td>
              </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="2"
                  className="text-center py-4 text-red-500 font-semibold"
                >
                  No buses found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pop-up */}
      {isPopupOpen && selectedBus && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-2xl text-center">
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              Tracking: {selectedBus.label}
            </h2>

            {!tracking ? (
              <button
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-500 transition"
                onClick={startTracking}
              >
                Start Tracking
              </button>
            ) : (
              <MapContainer
                center={
                  driverLocation
                    ? [driverLocation.lat, driverLocation.lng]
                    : routes[selectedBus]?.stops?.[0]?.coords || [12.9051, 80.2279]
                }
                zoom={13}
                style={{ height: "400px", width: "100%", position: "relative" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap contributors"
                />

                {/* 🚨 Show banner if bus not running */}
                {busStatus === "not_running" && (
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-2 rounded-lg shadow-md z-[1000]">
                    ❌ Bus not running for this route
                  </div>
                )}

                {/* ✅ Route line using RoutingMachine */}
                {selectedBus && (
                  <RoutingMachine
                    start={selectedBus.stops[0].coords}
                    end={selectedBus.stops[selectedBus.stops.length - 1].coords}
                  />
                )}

                

                {/* Driver Marker */}
                {driverLocation && (
                  <Marker position={[driverLocation.lat, driverLocation.lng]} icon={busIcon}>
                    <Popup>🚌 Driver Location</Popup>
                  </Marker>
                )}

                {/* User Marker */}
                {userLocation && (
                  <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
                    <Popup>📍 Your Location</Popup>
                  </Marker>
                )}
              </MapContainer>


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
  );
};

export default Service;



<div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
  {/* Background */}
  <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: "url('/clgbus3.webp')" }}
  ></div>

  {/* Dark overlay + content container */}
  <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-4 pt-24 pb-5">
    <h1 className="text-3xl md:text-4xl font-bold text-center underline text-white mb-6">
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
      <table className="w-full table-auto border-collapse text-center">
        <thead className="bg-blue-200">
          <tr>
            <th className="px-4 py-2 border">Route Name</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {buses.map((bus, idx) => (
            <tr key={idx} className="hover:bg-blue-50">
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
  </div>
</div>
  );
};