import { useState, useEffect } from "react";

export default function useGeolocation() {
    const [position, setPosition] = useState({
        latitude: 0,
        longtitude: 0
    });

    useEffect(() => {
        const geo = navigator.geolocation;
        
        function onSuccess(position) {
            setPosition({
                latitude: position.coords.latitude,
                longtitude: position.coords.longtitude
            });
        }
        function onError(error) {
            console.error("Error retrieving geolocation:", error);
        }
        const watcher = geo.watchPosition(onSuccess, onError);
        return () => geo.clearWatch(watcher);
    }, [])
}