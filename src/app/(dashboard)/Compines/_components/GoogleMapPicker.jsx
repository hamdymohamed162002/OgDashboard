"use client";

import { useEffect, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";

const GOOGLE_MAPS_API_KEY = "AIzaSyDLyiBSxFMMaxUkk8ewSeTsZUf6_i9DZqY"; // Replace with your actual key

const DEFAULT_LOCATION = { lat: 31.9539, lng: 35.9106 }; // Default to a central location in Jordan

export default function GoogleMapPicker({ setLocations, locations }) {
  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  const [location, setLocation] = useState(DEFAULT_LOCATION);

  useEffect(() => {
    if (!locations?.lat || !locations?.lng) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const currentLoc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setLocation(currentLoc);
          setLocations(currentLoc);
        },
        (error) => {
          console.warn("Geolocation denied or failed:", error);
          setLocation(DEFAULT_LOCATION);
          setLocations(DEFAULT_LOCATION);
        }
      );
    } else {
      setLocation({
        lat: Number(locations.lat),
        lng: Number(locations.lng),
      });
    }
  }, []);

  useEffect(() => {
    const loader = new Loader({
      apiKey: GOOGLE_MAPS_API_KEY,
      version: "weekly",
      libraries: ["places"],
    });

    loader.load().then(() => {
      const mapInstance = new google.maps.Map(document.getElementById("map"), {
        center: location,
        zoom: 10,
      });
      setMap(mapInstance);

      const markerInstance = new google.maps.Marker({
        position: location,
        map: mapInstance,
        draggable: true,
      });
      setMarker(markerInstance);

      markerInstance.addListener("dragend", () => {
        const newPosition = markerInstance.getPosition();
        const newLoc = {
          lat: newPosition.lat(),
          lng: newPosition.lng(),
        };
        setLocation(newLoc);
        setLocations(newLoc);
      });

      mapInstance.addListener("click", (event) => {
        const newLoc = {
          lat: event.latLng.lat(),
          lng: event.latLng.lng(),
        };
        setLocation(newLoc);
        setLocations(newLoc);
        markerInstance.setPosition(newLoc);
      });
    });
  }, [location]); // React to location state

  return (
    <div>
      <div id="map" className="w-full h-[500px] border rounded"></div>
      <p className="mt-2">Latitude: {location.lat.toFixed(6)}</p>
      <p>Longitude: {location.lng.toFixed(6)}</p>
    </div>
  );
}
