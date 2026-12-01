import { useEffect, useRef } from "react"
import L from 'leaflet'
import useLocalStorage from "../hooks/useLocalStorage"

export default function Map() {
    const mapRef = useRef();
    const userRef = useRef();

    const [userPosition, setUserPosition] = useLocalStorage('USER_MARKER', {
        latitude: 0,
        longtitude: 0
    });


    useEffect(() => {
        mapRef.current = L
            .map("map")
            .setView([userPosition.latitude, userPosition.longtitude], 17)
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	        maxZoom: 19,
	        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(mapRef.current);
    }, [])

    useEffect(() => {
        setUserPosition({...userPosition}); 

    }, [userPosition.latitude, userPosition.longtitude])
    return ( 
        <div id="map" ref={mapRef}>

        </div>
    )
}