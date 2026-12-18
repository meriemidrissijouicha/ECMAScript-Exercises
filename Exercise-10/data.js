export const students = [
    { name: "Youssef", score: 17 },
    { name: "Salma", score: 12 },
    { name: "Adam", score: 19 },
    { name: "Lina", score: 14 }
];

export function getPassingNames(list, minScore = 15) {
    return list
        .filter(student => student.score >= minScore)
        .map(student => student.name);
}
