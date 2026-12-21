import assert from "node:assert/strict";
import {environmentalDamage,foodForPrey,selectPreySpecies} from "../ecology.js";

assert.ok(foodForPrey("grazer",.9,0)>foodForPrey("grazer",.2,0),"Grazers must benefit from plant cover");
assert.ok(Math.abs(foodForPrey("burrower",.5,0)-.01375)<1e-10,"Burrower food must follow its plant-based detritus niche");
assert.equal(foodForPrey("scavenger",0,0),0,"Scavengers cannot feed without carrion");
assert.ok(foodForPrey("scavenger",0,10)>0,"Scavengers must gain food from carrion");
assert.equal(foodForPrey("unknown",1,10),0,"Unknown fauna must not receive a diet");

const base={plantCover:.9,rain:.2,carrion:0,speciesCounts:{grazer:0,burrower:0,scavenger:0},capacity:40};
assert.equal(selectPreySpecies({...base,roll:0}),"grazer","High plant cover should favor grazers at the start of the weighted roll");
assert.equal(selectPreySpecies({...base,speciesCounts:{grazer:40,burrower:40,scavenger:40},roll:.5}),null,"Species at their population ceilings must not reproduce");
assert.equal(selectPreySpecies({...base,capacity:0,roll:.5}),null,"A zero habitat capacity must block births");
assert.equal(selectPreySpecies({...base,plantCover:0,rain:1,roll:.4}),"burrower","Wet habitats should retain a burrower niche when grazers are food-limited");
assert.equal(selectPreySpecies({...base,carrion:8,roll:.999}),"scavenger","Carrion-rich habitats should support a scavenger niche");
console.log("Ecology tests passed: diet responses, carrion feeding, niche weighting and species caps.");

const mild={oxygen:20.8,temperature:21};
assert.equal(environmentalDamage({resist:.5,adapt:.5},mild),0,"Comfortable conditions should not cause environmental damage");
const lowOxygen={oxygen:12,temperature:21};
assert.ok(environmentalDamage({resist:.9,adapt:.5},lowOxygen)<environmentalDamage({resist:.1,adapt:.5},lowOxygen),"Resistance genes must reduce low-oxygen damage");
const heat={oxygen:20.8,temperature:34};
assert.ok(environmentalDamage({resist:.5,adapt:.9},heat)<environmentalDamage({resist:.5,adapt:.1},heat),"Adaptation genes must reduce thermal damage");
assert.ok(environmentalDamage({resist:0,adapt:0},{oxygen:12,temperature:34})>0,"Harsh environments must cause measurable damage");
console.log("Environmental selection tests passed: resistance and adaptation reduce habitat stress.");
