import assert from "node:assert/strict";
import {environmentalDamage,foodForPrey,preyEnvironmentalDamage,preyRecovery,selectBreedingPair,selectPreySpecies} from "../ecology.js";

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

const breeders=[
  {id:1,fitness:10,genes:{adapt:.1,sense:.1,resist:.1,social:.1,metabolism:.1,size:.1}},
  {id:2,fitness:9,genes:{adapt:.9,sense:.9,resist:.9,social:.9,metabolism:.9,size:.9}},
  {id:3,fitness:1,genes:{adapt:.5,sense:.5,resist:.5,social:.5,metabolism:.5,size:.5}}
];
const [selectedParent,selectedMate]=selectBreedingPair(breeders,0,.99);
assert.equal(selectedParent.id,1,"Breeding selection should favor the fitter parent");
assert.equal(selectedMate.id,2,"Mate selection should favor genetic distance within the selected pool");
assert.notEqual(selectedParent.id,selectedMate.id,"Two available breeders should not self-pair");
const [onlyParent,onlyMate]=selectBreedingPair([breeders[0]],0,0);
assert.equal(onlyParent.id,onlyMate.id,"A single eligible breeder should safely self-pair");
assert.deepEqual(selectBreedingPair([],0,0),[null,null],"An empty breeding pool should return no parents");
console.log("Breeding tests passed: fitness selection, genetic diversity and safe fallback.");


assert.equal(preyEnvironmentalDamage("grazer",{oxygen:20.8,temperature:21}),0,"Stable habitat should not harm wild prey");
assert.ok(preyEnvironmentalDamage("grazer",{oxygen:10,temperature:38})>0,"Severe climate should damage wild prey");
assert.ok(preyEnvironmentalDamage("burrower",{oxygen:10,temperature:38})<preyEnvironmentalDamage("grazer",{oxygen:10,temperature:38}),"Burrowers should be more buffered against harsh conditions");
assert.ok(preyEnvironmentalDamage("scavenger",{oxygen:10,temperature:38})>preyEnvironmentalDamage("grazer",{oxygen:10,temperature:38}),"Scavengers should be more sensitive to severe habitat stress");
assert.equal(preyEnvironmentalDamage("unknown",{oxygen:10,temperature:38}),preyEnvironmentalDamage("grazer",{oxygen:10,temperature:38}),"Unknown species should use the baseline stress response");
console.log("Wildlife survival tests passed: climate stress, species resilience and carrion-producing deaths.");


assert.ok(preyRecovery("grazer",80,{oxygen:20,temperature:21})>0,"Well-fed prey should recover in a stable habitat");
assert.equal(preyRecovery("grazer",40,{oxygen:20,temperature:21}),0,"Hungry prey should not recover");
assert.equal(preyRecovery("grazer",80,{oxygen:12,temperature:21}),0,"Low oxygen should block recovery");
assert.equal(preyRecovery("grazer",80,{oxygen:20,temperature:36}),0,"Extreme temperature should block recovery");
assert.ok(preyRecovery("burrower",80,{oxygen:20,temperature:21})>preyRecovery("scavenger",80,{oxygen:20,temperature:21}),"Burrowers should recover faster in stable shelter");
console.log("Wildlife recovery tests passed: food reserves, climate gating and species differences.");
