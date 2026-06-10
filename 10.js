"use strict";
class University {
    name;
    year;
    location;
    state;
    constructor(name, year, location, state) {
        this.name = name;
        this.year = year;
        this.location = location;
        this.state = state;
    }
}
const univ = new University("GIETU", 1999, "Gunupur", "Odisha");
console.log(univ.name);
console.log(univ.year);
console.log(univ.location);
console.log(univ.state);
