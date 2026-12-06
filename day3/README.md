# Day 3: Foggy Forest

## Part One

The train comes to a stop in a large, misty forest. The Elves are here for petrichor, and they need the highest quality petrichor possible. The best petrichor comes from natural forests, but the Elves are having trouble remembering whether this part of the forest is natural or artificial.

The local afforestation protocols call for trees in artificial forests to be somewhat evenly spaced, causing them to sometimes appear in predictable arrangements. Even if the forest has been left unattended for a while, these predictable arrangements can sometimes still be detected.

That's where you come in. The Elves hand you a map of all of the trees in the area (your puzzle input).

The map is a grid where each position either contains a tree (`#`) or just ground (`.`). Your job is to count the number of times that four trees occur exactly at the four corners of a grid-aligned square.

For example, each of these small maps contains one square:

```
#...#
.....
.....
.....
#...#
```

```
.#..#
.....
.....
.#..#
.....
```

```
.....
.....
.##..
.##..
.....
```

```
#.###
.##.#
##.##
.#.#.
.##.#
```

These maps each contain two squares:

```
#..#
.##.
.##.
#..#
```

```
#...#
.....
..#.#
.....
#.#.#
```

```
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
```

```
.##..
.##.#
.....
#.##.
..##.
```

This map contains 5 squares (four small and one large):

```
#.#.#
.....
#.#.#
.....
#.#.#
```

This map contains 30 squares:

```
#####
#####
#####
#####
#####
```

Analyze your map of all the trees in the area. How many squares does the map contain?

## Part Two

As you're finishing your analysis, one of the Elves points out that the local afforestation protocols don't actually require that the trees be planted in a grid-aligned way. The resulting squares might be rotated!

Your job is once again to count squares, but now, you'll need to include squares at any rotation. For example, these maps each contain one square:

```
#...#
.....
.....
.....
#...#
```

```
.#...
....#
.....
#....
...#.
```

```
..#..
.....
#...#
.....
..#..
```

```
....#..
.......
#......
.......
......#
.......
..#....
```

These maps each contain 6 squares (four small squares, a medium square, and a large square):

```
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#
```

```
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
```

This map contains 5 squares:

```
#.###
.##.#
##.##
.#.#.
.##.#
```

This map contains 196 squares:

```
#######
#######
#######
#######
#######
#######
#######
```

Analyze your map again. Allowing for rotated squares, how many squares does the map contain?

## Example input

Each map above is a whole `input.txt`. Expected answers:

| Map | Part 1 (grid-aligned) | Part 2 (any rotation) |
|---|---|---|
| `#...#` / 3 empty rows / `#...#` | 1 | 1 |
| the `#.###` map | 1 | 5 |
| the `#.#.#` map with empty rows between | 5 | 6 |
| the full 5×5 `#####` map | 30 | 50 |
| the full 7×7 `#######` map | not given | 196 |

Part 2 values for the `#.#.#` map (6) and the 5×5 map (50) aren't in the puzzle text. I got them from my own counter, and they're consistent with the stated 196 for the 7×7 map.

Quick test strings:

```js
// part 1: totalSquaresWithoutRotation
totalSquaresWithoutRotation('#...#\n.....\n.....\n.....\n#...#')  // 1
totalSquaresWithoutRotation('#.#.#\n.....\n#.#.#\n.....\n#.#.#')  // 5
totalSquaresWithoutRotation('#####\n#####\n#####\n#####\n#####')  // 30

// part 2: totalSquaresWithRotation
totalSquaresWithRotation('#.###\n.##.#\n##.##\n.#.#.\n.##.#')      // 5
totalSquaresWithRotation('#######\n#######\n#######\n#######\n#######\n#######\n#######')  // 196
```
