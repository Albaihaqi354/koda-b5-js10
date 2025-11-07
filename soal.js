const num = [5, 4, 3, 2, 1]
let min = num[0]

console.log(Math.min(...num))

for (let i = 1; i < num.length; i++) {
    if (num[i] < min) {
        min = num[i]
    }
}
console.log(min)
