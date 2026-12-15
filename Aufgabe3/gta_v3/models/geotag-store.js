// File origin: VS1LAB A3

const { tagList } = require("./geotag-examples");

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags
 * 
 * Use an array to store a multiset of geotags.
 * - The array must not be accessible from outside the store.
 * 
 * Provide a method 'addGeoTag' to add a geotag to the store.
 * 
 * Provide a method 'removeGeoTag' to delete geo-tags from the store by name.
 * 
 * Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
 * - The location is given as a parameter.
 * - The proximity is computed by means of a radius around the location.
 * 
 * Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */
class InMemoryGeoTagStore{

    // TODO: ... your code here ... ------------------------------------
    #allGeoTags = [...tagList];


    addGeoTag (tag){
        this.#allGeoTags.push(tag);
    }

    removeGeoTag(name) {
        this.#allGeoTags = this.#allGeoTags.filter(tag => tag.name !== name);
    }

    haversineDistance(lat1, lon1, lat2, lon2) {
        const R = 6371000;                          // Erdradius in meter
        const toRad = deg => deg * Math.PI / 180;   // umrechnung in radiant

        const dLat = toRad(lat2 - lat1);            // differenz berechnen
        const dLon = toRad(lon2 - lon1);
        const a = Math.sin(dLat / 2) ** 2 +         // ** = ^2      //breitendifferenz
                  Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *   // längendiffernez
                  Math.sin(dLon / 2) ** 2;
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));   // berechnet zentralwinkel
        
        return R * c; // in metern
}

    getNearbyGeoTags(location, radius) {
        return this.#allGeoTags.filter(tag =>
            haversineDistance(location.lat, location.lon, tag.lat, tag.lon) <= radius
        );
    }

    searchNearbyGeoTags(location, radius, keyword) {
        return this.getNearbyGeoTags(location, radius).filter(tag => {
            const nameMatch = tag.name.toLowerCase().includes(keyword.toLowerCase());
            const hashtagMatch = tag.hashtags.some( ht => ht.toLowerCase().includes( keyword.toLowerCase() ) );
            
            return nameMatch || hashtagMatch; // eins reicht
        });
    }
}

module.exports = InMemoryGeoTagStore
