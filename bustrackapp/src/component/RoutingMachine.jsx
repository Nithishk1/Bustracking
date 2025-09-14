// import { useEffect } from "react";
// import { useMap } from "react-leaflet";
// import L from "leaflet";
// import "leaflet-routing-machine";

// const RoutingMachine = ({ start, end, waypoints = [] }) => {
//   const map = useMap();

//   useEffect(() => {
//     if (!map || !start || !end) return;

//     // map.eachLayer((layer) => {
//     //   if (layer instanceof L.Routing.Control) {
//     //     map.removeControl(layer);
//     //   }
//     // });

//     const routingControl = L.Routing.control({
//       waypoints: [
//         L.latLng(start[0], start[1]),
//         ...waypoints.map((point) => L.latLng(point[0], point[1])),
//         L.latLng(end[0], end[1]),
//       ],
//       // routeWhileDragging: true,
//       lineOptions: {
//         styles: [{ color: "#1E90FF", weight: 5 }], // Customize route color
//       },
//       createMarker: () => null, // Hide default markers
//     }).addTo(map);

//     setTimeout(() => {
//       document.querySelector(".leaflet-routing-container")?.remove();
//     }, 500);

//     return () => map.removeControl(routingControl);
//   }, [map, start, end, waypoints]);

//   return null;
// };

// export default RoutingMachine;

import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

const RoutingMachine = ({ stops }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !stops || stops.length < 2) return;

    // remove old routing controls
    map.eachLayer((layer) => {
      if (layer._container && layer._container.classList?.contains("leaflet-routing-container")) {
        map.removeControl(layer);
      }
    });

    const routingControl = L.Routing.control({
      waypoints: stops.map((s) => L.latLng(s[0], s[1])),
      router: L.Routing.osrmv1({
        serviceUrl: "https://router.project-osrm.org/route/v1", // public OSRM server
      }),
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,
      lineOptions: {
        styles: [{ color: "blue", weight: 5 }],
      },
      createMarker: () => null, // hide default markers
    }).addTo(map);

    // hide the side panel
    setTimeout(() => {
      document.querySelector(".leaflet-routing-container")?.remove();
    }, 500);

    return () => {
      map.removeControl(routingControl);
    };
  }, [map, stops]);

  return null;
};

export default RoutingMachine;
