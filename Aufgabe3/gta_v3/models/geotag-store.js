// File origin: VS1LAB A3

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
class InMemoryGeoTagStore {

    // TODO: ... your code here ...
    #geotags = [];

    addGeoTag(geoTag) {
        this.#geotags.push(geoTag);
    }

    removeGeoTag(name) {
        this.#geotags = this.#geotags.filter(geoTag => geoTag.name !== name);
    }

    #distance(lat1, lon1, lat2, lon2) {
        const kmPerDegree = 111.32;
        const meanLatRad = ((lat1 + lat2) / 2) * Math.PI / 180;   // average latitude, in radians

        const dy = (lat2 - lat1) * kmPerDegree;                        // north-south distance in km
        const dx = (lon2 - lon1) * kmPerDegree * Math.cos(meanLatRad); // east-west distance in km

        return Math.sqrt(dx ** 2 + dy ** 2);                           // Pythagoras
    }

    getNearbyGeoTags(latitude, longitude, radius) {
        return this.#geotags.filter(geoTag =>
            this.#distance(latitude, longitude, geoTag.latitude, geoTag.longitude) <= radius);
    }

    searchNearbyGeoTags(latitude, longitude, radius, keyword) {
        const nearGeoTags = this.getNearbyGeoTags(latitude, longitude, radius);
        return nearGeoTags.filter(geoTag =>
            (geoTag.name.toLowerCase().includes(keyword.toLowerCase())) ||
            (geoTag.hashtag.toLowerCase().includes(keyword.toLowerCase()))
        );
    }

}

module.exports = InMemoryGeoTagStore
