
class Person {

    /**
     * Creates a Person object.
     * @param {string} name - Person's name
     * @param {number} age - Person's age
     */
    constructor(name, age) {

        /** @type {string} */
        this.name = name;

        /** @type {number} */
        this.age = age;
    }

    /**
     * Displays the person's greeting message.
     * @returns {void}
     
    greet() {
        console.log(
            `Hello, my name is ${this.name} and I am ${this.age} years old`
        );
    }
}

const person1 = new Person("Surya", 21);


person1.greet();
