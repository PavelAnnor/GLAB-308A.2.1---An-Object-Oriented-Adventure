//PART 7  Adventure Forth
class Character {
  //STATIC PROPERTIES
  static MAX_HEALTH = 100;

  //PRIVATE PROPERTIES
  #health;

  constructor(name) {
    this.name = name;
    this.#health = Character.MAX_HEALTH;
    this.inventory = [];
    this.companion = null;
    this.powerMultiplier = 1; //added multiplier for rolls
  }

  //roll method for actions
  roll() {
    const result = Math.floor((Math.random() * 20 + 1) * this.powerMultiplier); //chaged it to modififer multiples by a number rather than adds
    console.log(`${this.name} rolled a ${result}.`);
    return result;
  }

  //getter for health
  get health() {
    return this.#health;
  }

  //to increase health
  incHealth(hp) {
    this.#health += hp;
    if (this.#health > 100) this.#health = 100;
  }

  //to decrease health
  decHealth(hp) {
    this.#health -= hp;
  }

}

class Spell {
  static SPELLS = [
    { name: "Knife Throw", skill: Spell.KNIFE_THROW, owner: null },
    { name: "Silent Ambush", skill: Spell.SILENT_AMBUSH, owner: null },
    { name: "Divine Heal", skill: Spell.DIVINE_HEAL, owner: null },
    {
      name: "Great Arrow Assault",
      skill: Spell.GREAT_ARROW_ASSAULT,
      owner: null,
    },
    { name: "Gallant Charge", skill: Spell.GALLANT_CHARGE, owner: null },
    { name: "Life Drain", skill: Spell.LIFE_DRAIN, owner: null },
    { name: "Warrior's Resolve", skill: Spell.WARRIORS_RESOLVE, owner: null },
    { name: "Mind Capture", skill: Spell.MIND_CAPTURE, owner: null },
  ];



  constructor(owner) {
    let index = Adventurer.ROLES.indexOf(owner.role);
    console.log(index)
    this.name = Spell.SPELLS[index].name;
    this.skill = Spell.SPELLS[index].skill;
    this.owner = owner
  }

  //skill does 5 damage
  static KNIFE_THROW(target) {
    console.log(this.owner.name + ` cocks his arm back and performs KNIFE THROW!`)
    console.log(`A single knife is thrown! Not very fast... but it hits its mark for meager damage. 5 damage.`);
    target.decHealth(5);
  }

  //spell with chance of crit damage
  static SILENT_AMBUSH(target) {

     console.log(`${this.owner.name} prepares SILENT AMBUSH. They step back and dissapears into the shadows...`);

    let critChance = Spell.generateRandomNumber(100);
    if(critChance>30){
      console.log(`They appear behind ${target.name}. Their knife finds its target with a devastating blow! Critical hit! 30 damage!`)
      target.decHealth(30)
    }
    else{
       console.log(`They appear to the left. Their knife finds its target, 10 damage!`);
       target.decHealth(10);

    }

   
  }

  //heals
  static DIVINE_HEAL(target=this) {
    console.log(  `${this.owner.name} raises their staff and casts DIVINE HEAL. A brillant glow engulfs the area! Healed by 20%`);
    target.incHealth(20);
  }

  //generate random about of arrows, hitting for 2 damage each
  static GREAT_ARROW_ASSAULT(target) {
    console.log(`${this.owner.name} loads their cross bow and aims! GREAT ARROW ASSAULT is unleashed!`,);
    let arrows = Spell.generateRandomNumber(8);
    for (let i = 0; i < arrows; i++){
      console.log(`An arrow finds its mark! Hits for 2 damage!`)
      target.decHealth(2);   
    } 
    console.log(`${arrows} arrows total fired!`)
  }

  //hits for 15 damage, 20% chance of missing tho
  static GALLANT_CHARGE(target) {
    console.log(`${this.owner.name} readies his lance and charges recklessly with all their might! GALLANT CHARGE hurtles towards ${target.name}!`);
    let hitChance = Spell.generateRandomNumber(100);
    if(hitChance>20){
      console.log(`The lance finds its mark with a wicked blow! 15 damage dealth`)
      target.decHealth(15);
    }
    else{
    console.log(`The lance... misses! ${this.owner.name} slams into a tree and hurts themselves for 5 damage!`);
    this.owner.decHealth(5);
    }
    
  }

  //draisn 10 life from target heals by 10 
  static LIFE_DRAIN(target) {
    console.log(`${this.owner.name} rasies his bone staff and casts LIFE DRAIN...`);
    target.decHealth(10)
    this.owner.incHealth(10)
    console.log(`They drain lifeforce from ${target.name} and heal by 10 HP. `)
  }

  //raises powermukltiply for increased damage on rolls for duels
  static WARRIORS_RESOLVE(target) {
    console.log(`${this.owner.name} evokes WARRIOR"S RESOLVE!`)
    this.owner.powerMultiplier +=0.2
    console.log(`They focus and concentrate their power! Damage up! Power multiplier now ${this.owner.powerMultiplier}`);  
  }

  //steals mana
  static MIND_CAPTURE(target) {
     console.log(`${this.owner.name} casts a spirit projection and enters ${target.name}'s mind  with MIND CAPTURE. They lose 30 mana and 5 HP!`);
     target.decHealth(5)
     target.decMana(30)

  }

  static generateRandomNumber(num){
    return Math.floor(Math.random()*num)+1
  }
}


class Adventurer extends Character {

  //STATIC PROPERTIES
  static ROLES = [
    "Dredge",
    "Assassin",
    "Healer",
    "Archer",
    "Crusader",
    "Necromancer",
    "Warrior",
    "Warlock",
  ];

  

  //PRIVATE PROPERTIES
  #mana;
  constructor(name, role) {
    super(name); //only passes name to the charater super constrcutor
     //if role isnt given or valid, default to dregde
    if (!Adventurer.ROLES.includes(role)) {
      this.role = Adventurer.ROLES[0];
      this.spell = new Spell(this)
    } else {
      this.role = role;
      this.spell = new Spell(this);
    }
    this.#mana = 100;
    this.inventory.push("Bedroll", "Gold Coins(x50)"); // Every adventurer starts with a bed and 50 gold coins.
    

    console.log(
      `\n${this.name} the ${this.role} has been summoned!`,
    );
    this.toString()
  }

  get mana() {
    return this.#mana;
  }

  toString(){
    for(let prop in this){
      console.log(`${prop}: ${this[prop]} `)
    }
    console.log(`Health Points: ` +this.health)
    console.log(`Mana Points: ` + this.mana);
  }

  //to increase health
  incMana(mp) {
    this.#mana += mp;
  }
  //to decrease health
  decMana(mp) {
    this.#mana -= mp;
  }

  duel(){}

  

  // Adventurers have the ability to scout ahead of them.
  scout() {
    console.log(`\n${this.name} is scouting ahead...`);
    super.roll();
  }
  //increases health by 5 hp for every hour slept
  rest(hours) {
    console.log(`\n${this.name} is going to bed...`);
    super.incHealth(hours * 5);
    this.incMana(hours * 3);

    console.log(
      `${this.name} woke up feeling slight better! His health is now ${this.health}. His mana is now ${this.#mana}.  `,
    );
  }
}



class Companion extends Character {
  static TYPES = ["Dog", "Cat", "Dragon", "Flea", "Hawk"];
  constructor(name, type) {
    super(name);
    if (!Companion.TYPES.includes(type)) this.type = Companion.TYPES[0];
    else this.type = type;
    console.log(`\n${this.name} the ${this.type} is ready to partner up!`);
  }
}



class AdventurerFactory {
  constructor(role) {
    if(role)
    console.log(`\nA party of ${role}s has been summoned!`);
  else
    console.log(`\nA party of strangers has been summoned!`);

    this.partyRole = role;
    this.adventurers = [];
  }

  generate(...names) {
    for (let name of names) {
      const newAdventurer = new Adventurer(name, this.partyRole);
      this.adventurers.push(newAdventurer);
    }
  }

  findByIndex(index) {
    return this.adventurers[index];
  }

  findByName(name) {
    return this.adventurers.find((a) => a.name === name);
  }
}

class RandomAdventurerFactory extends AdventurerFactory{

  //privde a buch of names, random roles will be generated
  constructor(...names){
    super()//emprty array of advneturees

    this.generate(names) //cll the generate method
  }

  //overridden geneerate accepts an array
  generate(names){
     for (let name of names) {
      let randomRole = Math.floor(Math.random()*Adventurer.ROLES.length)
      const newAdventurer = new Adventurer(name,Adventurer.ROLES[randomRole] );
      this.adventurers.push(newAdventurer);
    }
  }
}




console.log(Adventurer.ROLES)

const timothy = new Adventurer("Timothy", "Dredge")
const jade = new Adventurer("Jade", "Assassin")
const renalla = new Adventurer("Renalla", "Healer");
const maise = new Adventurer("Maise", "Archer");
const gideon = new Adventurer("Gideon", "Crusader")
const qyburn = new Adventurer("Qyburn", "Necromancer");
const harold = new Adventurer("Harold", "Warrior");
const alex = new Adventurer("Alexander", "Warlock");


const testDummy = new Adventurer("Dummy", "Dredge")

console.log("\nTesting Dredge Skill:")
timothy.spell.skill(testDummy)
console.log("Attacker health:")
console.log(timothy.health)

console.log("Test dummy Health");
console.log(testDummy.health)
testDummy.incHealth(100)

console.log("\nTesting Assassin Skill:");
jade.spell.skill(testDummy)
console.log("Attacker health:");
console.log(jade.health);

console.log("Test dummy Health");
console.log(testDummy.health);
testDummy.incHealth(100);


console.log("\nTesting Healer Skill:");
testDummy.decHealth(90)
console.log(`Testing target heal: ${testDummy.name} starts at ${testDummy.health}`)
renalla.spell.skill(testDummy);
console.log(`Health after heal ${testDummy.health}`);
console.log("test self heal later")
testDummy.incHealth(100);



console.log("\nTesting Archer Skill:");
maise.spell.skill(testDummy);
console.log("Attacker health:");
console.log(maise.health);

console.log("Test dummy Health");
console.log(testDummy.health);
testDummy.incHealth(100);




console.log("\nTesting Crusader Skill:");
gideon.spell.skill(testDummy);
console.log("Attacker health:");
console.log(gideon.health);

console.log("Test dummy Health");
console.log(testDummy.health);
testDummy.incHealth(100);


console.log("\nTesting Necromancer Skill:");
console.log("Attacker health before life drain:");

//set their healths for testing
qyburn.decHealth(50)
testDummy.incHealth(100);
console.log(qyburn.health);
console.log("Test dummy Health before life drain");
console.log(testDummy.health);

qyburn.spell.skill(testDummy);

console.log("Attacker health after life drain:");
console.log(qyburn.health);
console.log("Test dummy Health after life drain");
console.log(testDummy.health);



console.log("\nTesting Warrior Skill:");
console.log("work on increased damage stuff ltr");
console.log(`Powermult before skill:`)
console.log(harold.powerMultiplier);
harold.spell.skill(testDummy);
console.log("New power powerMult:");
console.log(harold.powerMultiplier);
testDummy.incHealth(100);



console.log("\nTesting Warlock Skill:");
console.log("Attacker health and mana before skill");
alex.decHealth(30)
alex.decMana(30)
console.log(alex.health, alex.mana);

console.log("Test Dummy health and mana before skill");
testDummy.decHealth(30);
testDummy.decMana(30);
console.log(testDummy.health, testDummy.mana);

alex.spell.skill(testDummy)

console.log("Attacker health and mana after skill");
console.log(alex.health, alex.mana);
console.log("Test Dummy health and mana after skill");
console.log(testDummy.health, testDummy.mana);


















