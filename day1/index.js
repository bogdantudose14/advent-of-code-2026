const fs = require('fs');
const path = require("path")

const input = fs.readFileSync(path.join(__dirname,'input.txt'),'utf-8')

const topThreeIds = () => {
    const containerIds = input.trim().split('\n').map(Number)
    const idCounts = new Map()

    for (const id of containerIds) {
        idCounts.set(id, (idCounts.get(id) ?? 0)+1 )
    }
    
    return [...idCounts].sort((a,b)=>b[1]-a[1]).map((item)=> item[0]).slice(0,3).reduce((acc,item)=>acc*item,1)
}

const bottomThreeIds = () => {
    const containerIds = input.trim().split('\n').map(Number)
    const idCounts = new Map()

    for (const id of containerIds) {
        idCounts.set(id, (idCounts.get(id) ?? 0)+1 )
    }
    
    return [...idCounts].sort((a,b)=>a[1]-b[1]).map((item)=> item[0]).slice(0,3).reduce((acc,item)=>acc*item,1)
}

console.log(topThreeIds())
console.log(bottomThreeIds())
