const fs = require('fs')
const path = require('path')

const treesInput = fs.readFileSync(path.join(__dirname,'input.txt'),'utf8').trim()

// console.log(treesInput)



const totalSquaresWithoutRotation = (input) => {

    const grid = input.split('\n')
    // console.log(grid.length, grid[0].length);
    // console.log(grid[0][500]); // undefined
    // console.log(grid[500][0]); // error

    const isTree = (r,c) => {
        return grid[r]?.[c] === '#'
    }

    let totalSquares = 0 

    for (let r = 0; r < grid.length; r++) 
         for (let c = 0; c < grid[r].length; c++) {
            if(!isTree(r,c)) 
                continue
            for(let k = 1; k<grid[r].length - c; k++) {
                if(!isTree(r,c+k))
                    continue
                if(!isTree(r+k,c))
                    continue
                if(!isTree (r+k,c+k))
                    continue
                totalSquares++ }
            }
    
    return totalSquares

}

const totalSquaresWithRotation = (input) => {

    const grid = input.split('\n')
    // console.log(grid.length, grid[0].length);
    // console.log(grid[0][500]); // undefined
    // console.log(grid[500][0]); // error

    const isTree = (r,c) => {
        return grid[r]?.[c] === '#'
    }

    let totalSquares = 0 

    for (let r = 0; r < grid.length; r++) 
         for (let c = 0; c < grid[r].length; c++) {
            if(!isTree(r,c)) 
                continue
            for(let dr=0; dr< grid.length; dr++)
                for (let dc=1; dc<grid.length; dc++) {
                    if(!isTree(r+dr,c+dc))
                        continue
                    if(!isTree(r+dr+dc,c+dc-dr))
                        continue
                    if(!isTree (r+dc,c-dr))
                        continue
                    totalSquares++ }
            }
    
    return totalSquares

}

// console.log(totalSquaresWithoutRotation(treesInput))
console.log(totalSquaresWithRotation(treesInput));