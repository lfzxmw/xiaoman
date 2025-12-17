let a = [3,2,3,1,2,4,5,5,6]

let s = a.map(item =>item *= 2)
console.log(s)

s.forEach(item => console.log(item))
let d = s.filter(item => item >5)
console.log(d)

for (let [index,item] of d.entries()) {
    console.log(index, item)
}

for (let index of d.keys()) {
    console.log(index)
}

for(let index in d) {
    console.log(index)
}