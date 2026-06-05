//Part 1: Humble Beginnings
const adventurer = {
name: "Robin",
  health: 10,
  inventory: ["sword", "potion", "artifact"],
  companion: {
    name: "Leo",
    type: "Cat",
    companion: {
      name: "Frank",
      type: "Flea",
      inventory: ["small hat", "sunglasses"],
    },
  },
  roll(mod = 1) {
    const result = Math.floor(((Math.random() * 20) + 1) * mod); //chaged it to modififer multiples by a number rather than adds 
    console.log(`${this.name} rolled a ${result}.`);
    return result;
  },
};
console.log("Robins inventory:")
for (item of adventurer.inventory) {
  console.log(item);
}

adventurer.roll();
adventurer.roll();
adventurer.roll();


//Part 2: Class Fantasy
class Character {
  static MAX_HEALTH = 100;
  #health; //made mana private
  constructor(name) {
    this.name = name;
    this.#health = Character.MAX_HEALTH;
    this.inventory = [];
    this.companion = null;
  }
  roll(mod = 1) {
    const result = Math.floor((Math.random() * 20 + 1) * mod); //chaged it to modififer multiples by a number rather than adds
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
    if(this.#health>100)
      this.#health = 100
  }
  //to decrease health
  decHealth(hp) {
    this.#health -= hp;
  }
}

//Creating Robin with Character Class 
const robin = new Character("Robin");
robin.inventory = ["sword", "potion", "artifact"];
robin.companion = new Character("Leo");
robin.companion.type = "Cat";
robin.companion.companion = new Character("Frank");
robin.companion.companion.type = "Flea";
robin.companion.companion.inventory = ["small hat", "sunglasses"];

//Part 3: Class Features
class Adventurer extends Character {
  static ROLES = [
    "Dredge",
    "Assassin",
    "Healer",
    "Archer",
    "Bard",
    "Wizard",
    "Crusader",
    "Necromancer",
    "Warrior",
    "Warlock",
  ];

  static SPELLS = [
    { name: "Knife Thrown", dmg: 3 },
    { name: "Silent Ambush", dmg: 10 },
    { name: "Life Drain", dmg: 7 },
    { name: "Great Arrow Assult", dmg: 12 },
    { name: "Lyre's Allure", dmg: 5 },
    { name: "Thunder Strike", dmg: 15 },
    { name: "Gallant Charge", dmg: 9 },
    { name: "Astral Barage", dmg: 20 },
    { name: "Warrior's Swing", dmg: 10 },
    { name: "Mind Capture", dmg: 15 },
  ];
  #mana;
  constructor(name, role) {
    super(name); //only passes name to the charater super constrcutor
    if (!Adventurer.ROLES.includes(role)) {
      //if role isnt given or valid, default to dregde
      // Adventurers have specialized roles.
      this.role = Adventurer.ROLES[0];
      this.spells = [Adventurer.SPELLS[0]];
    } else {
      this.role = role;
      this.spells = [Adventurer.SPELLS[Adventurer.ROLES.indexOf(this.role)]];
    }
    this.#mana = 100;
    this.inventory.push("bedroll", "50 gold coins"); // Every adventurer starts with a bed and 50 gold coins.

    console.log(
      `\n${this.name} the ${this.role} has been summoned! Health: ${this.health}. Mana:${this.mana}`,
    );
  }

  get mana() {
    return this.#mana;
  }

  //to increase health
  incMana(mp) {
    this.#mana += mp;
  }
  //to decrease health
  decMana(mp) {
    this.#mana -= mp;
  }
  useSpell() {}
  duel(adventurer) {
    console.log(
      `${this.name} and ${adventurer.name} confront each other! A Duel ensures!`,
    );
    outerwhile: while (adventurer.health > 50 && this.health > 50) {
      console.log(`\nThe two adventurers clash!`);
      let x = this.roll();
      let y = adventurer.roll();

      //above a 15= a spell
      if (y > 17) {
        console.log(
          `${adventurer.name} unleashes a spell, ${adventurer.spells[0].name}! ${adventurer.spells[0].dmg} additional damage! `,
        );
        this.decHealth(adventurer.spells[0].dmg);
        console.log(`${this.name} Health: ${this.health}`);
        console.log(`${adventurer.name} Health: ${adventurer.health}`);
      }
      
      if (x > 17) {
        console.log(
          `${this.name} unleashes a spell, ${this.spells[0].name}! ${this.spells[0].dmg} additional damage! `,
        );
        adventurer.decHealth(this.spells[0].dmg);
        console.log(`${this.name} Health: ${this.health}`);
        console.log(`${adventurer.name} Health: ${adventurer.health}`);
      }
      if (x < y) {
        this.decHealth(1);
        console.log(adventurer.name + " won this round!");
        console.log(`${this.name} Health: ${this.health}`);
        console.log(`${adventurer.name} Health: ${adventurer.health}`);
      } else if (x > y) {
        adventurer.decHealth(1);
        console.log(this.name + " won this round!");
        console.log(`${this.name} Health: ${this.health}`);
        console.log(`${adventurer.name} Health: ${adventurer.health}`);
      } else {
        console.log(
          `The two warriors clashed with equal force! It's a stalemate!`,
        );
        console.log(`${this.name} Health: ${this.health}`);
        console.log(`${adventurer.name} Health: ${adventurer.health}`);
      }
    }

    if (adventurer.health == 50) {
      console.log(adventurer.name + ` loses, and kneels in defeat....`);
      console.log(this.name + " stands triumphantly!");
      return;
    }
    console.log(this.name + " loses, and kneels in defeat....");
    console.log(adventurer.name + ` stands triumphantly!`);
    return;
  }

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

class Companion extends Character{
  static TYPES = ["Dog", "Cat", "Dragon", "Flea", "Hawk"]
  constructor(name,type){
    super(name)
    if(!Companion.TYPES.includes(type))
      this.type = Companion.TYPES[0]
    else
      this.type = type
     console.log(`\n${this.name} the ${this.type} is ready to partner up!`);
  }
}

//Finally, change the declaration of Robin and the companions to use the new Adventurer and Companion classes
const Alex = new Adventurer("Alexander", "Warrior");
Alex.inventory.push("sword", "potion", "artifact")

const leo =  new Companion("Rheagar", "Dragon")
Alex.companion= leo

const frank = new Companion("Blindbolt", "Hawk");
leo.companion = frank
frank.inventory = ["small hat", "sunglasses"];

console.log(Alex)
console.log(leo);
console.log(frank);


class AdventurerFactory {
  
  constructor(role) {
    console.log(`\nA party of ${role}s has been summoned!`);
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

const healers = new AdventurerFactory("Healer");
healers.generate("Millicent", "Matilda", "Minerva");

const Seproth = new Adventurer("Seproth", "Necromancer");
Seproth.inventory.push("staff", "potion", "skull");

Alex.duel(Seproth)






// Part 4: Class Uniforms


// Part 5: Gather your Party


//part 7 in other js file










