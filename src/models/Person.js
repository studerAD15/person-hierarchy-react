// Base class
class Person {
  constructor(name, age) {
    this._name = name;
    this._age = age;
  }

  // Encapsulation
  get name() {
    return this._name;
  }

  get age() {
    return this._age;
  }

  getRole() {
    return "Person";
  }

  getDetails() {
    return null;
  }

  introduce() {
    return `Hello, my name is ${this.name}.`;
  }
}

// Student subclass
class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this._major = major;
  }

  getRole() {
    return "Student";
  }

  getDetails() {
    return `Major: ${this._major}`;
  }

  introduce() {
    return `${super.introduce()} I am studying ${this._major}.`;
  }
}

// Teacher subclass
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this._subject = subject;
  }

  getRole() {
    return "Teacher";
  }

  getDetails() {
    return `Subject: ${this._subject}`;
  }

  introduce() {
    return `${super.introduce()} I teach ${this._subject}.`;
  }
}

export { Person, Student, Teacher };
