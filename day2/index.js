const fs = require('fs')
const path = require('path')

const robotInput = fs.readFileSync(path.join(__dirname,'input.txt'),'utf8').trim()

const wayPoints = new Map(['r','o','y','g','b','v'].map((id,i) => [id,i]))

const totalRobotPath = (input) => {
 
    let distance = 0
 
    for(let i=0; i<input.length;i++) {
        
        let currentPoint = input[i]
        
        if(wayPoints.has(currentPoint)) {         
            let valueToAdd  = (wayPoints.get(currentPoint) - wayPoints.get(input[i-1] || 'r') +  wayPoints.size) % wayPoints.size || wayPoints.size
            
         distance += valueToAdd
        
        }
    }

    return distance
}

const totalRearrangedPath = (input) => {
 
    let path = [...input].sort((a,b)=>(wayPoints.get(b) || wayPoints.size) - (wayPoints.get(a) || wayPoints.size))
 
    return totalRobotPath(path.join(''))
    
}

 console.log(wayPoints);
 console.log(totalRobotPath(robotInput))
 console.log(totalRearrangedPath(robotInput))
