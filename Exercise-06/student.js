export default class Student {
    constructor(name, grade) {
        this.name = name;
        this.grade = grade;
    }

    describe() {
        return this.name + " has a grade of " + this.grade;
    }
}
