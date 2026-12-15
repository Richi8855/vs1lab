// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/** * 
 * A class representing geotags.
 * GeoTag objects should contain at least all fields of the tagging form.
 */
class GeoTag {

    // TODO: ... your code here ... ----------------------------------------
    constructor(name, lat, lon, hashtags = []){
        this.name = name;
        this.lat = lat;
        this.lon = lon;
        this.hashtags = hashtags;
        
        /*
        getGeoTag(){
            return this.name, this.latitude, this.longitude;
        }
        */
    }
    
}

module.exports = GeoTag;
