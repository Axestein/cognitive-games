// r,c are 0-indexed, r=row (top=0), c=col (left=0)
const LEVELS = [
  // Level 1 -- 4x4, one block in the way
  {
    rows: 4, cols: 4,
    ball: { r: 0, c: 0 }, hole: { r: 0, c: 3 },
    blocks: [
      { id: 'b1', color: '#c9a30a', cells: [[0,1],[0,2]] },
    ],
    rocks: [],
  },
  // Level 2 -- 4x4, two blocks, L path
  {
    rows: 4, cols: 4,
    ball: { r: 0, c: 0 }, hole: { r: 3, c: 3 },
    blocks: [
      { id: 'b1', color: '#c9a30a', cells: [[0,1],[0,2]] },
      { id: 'b2', color: '#7a3fc9', cells: [[1,3],[2,3]] },
      { id: 'b3', color: '#2fa35a', cells: [[3,0],[3,1]] },
    ],
    rocks: [],
  },
  // Level 3 -- 4x4, three blocks
  {
    rows: 4, cols: 4,
    ball: { r: 0, c: 0 }, hole: { r: 3, c: 3 },
    blocks: [
      { id: 'b1', color: '#c9a30a', cells: [[0,1],[0,2],[0,3]] },
      { id: 'b2', color: '#7a3fc9', cells: [[1,0],[2,0]] },
      { id: 'b3', color: '#2fa35a', cells: [[1,2],[1,3]] },
      { id: 'b4', color: '#d9822b', cells: [[3,1],[3,2]] },
    ],
    rocks: [],
  },
  // Level 4 -- 4x5, introduces one rock
  {
    rows: 4, cols: 5,
    ball: { r: 0, c: 0 }, hole: { r: 3, c: 4 },
    blocks: [
      { id: 'b1', color: '#c9a30a', cells: [[0,1],[0,2]] },
      { id: 'b2', color: '#7a3fc9', cells: [[1,4],[2,4]] },
      { id: 'b3', color: '#2fa35a', cells: [[2,1],[2,2]] },
    ],
    rocks: [[1,1],[3,1]],
  },
  // Level 5 -- 5x5, four blocks + two rocks, zigzag path
  {
    rows: 5, cols: 5,
    ball: { r: 0, c: 0 }, hole: { r: 4, c: 4 },
    blocks: [
      { id: 'b1', color: '#c9a30a', cells: [[0,1],[0,2],[0,3]] },
      { id: 'b2', color: '#7a3fc9', cells: [[1,4],[2,4],[3,4]] },
      { id: 'b3', color: '#2fa35a', cells: [[3,1],[3,2]] },
      { id: 'b4', color: '#d9822b', cells: [[2,0],[2,1]] },
    ],
    rocks: [[1,2],[3,3],[1,0]],
  },
  // Level 6 -- 5x5, five blocks + two rocks
  {
    rows: 5, cols: 5,
    ball: { r: 0, c: 0 }, hole: { r: 4, c: 0 },
    blocks: [
      { id: 'b1', color: '#c9a30a', cells: [[0,1],[1,1]] },
      { id: 'b2', color: '#7a3fc9', cells: [[2,0],[2,1]] },
      { id: 'b3', color: '#2fa35a', cells: [[3,0],[3,1],[3,2]] },
      { id: 'b4', color: '#d9822b', cells: [[1,3],[2,3]] },
      { id: 'b5', color: '#2b7fd9', cells: [[0,3],[0,4]] },
    ],
    rocks: [[4,1],[1,0]],
  },
  // Level 7 -- 5x5, four blocks + two rocks
  {
    rows: 5, cols: 5,
    ball: { r: 4, c: 0 }, hole: { r: 0, c: 4 },
    blocks: [
      { id: 'b1', color: '#c9a30a', cells: [[3,0],[3,1]] },
      { id: 'b2', color: '#7a3fc9', cells: [[2,1],[2,2]] },
      { id: 'b3', color: '#2fa35a', cells: [[1,3],[1,4]] },
      { id: 'b4', color: '#d9822b', cells: [[0,1],[0,2]] },
    ],
    rocks: [[2,4],[4,3],[1,0]],
  },
  // Level 8 -- 5x5, five blocks + two rocks
  {
    rows: 5, cols: 5,
    ball: { r: 0, c: 4 }, hole: { r: 4, c: 0 },
    blocks: [
      { id: 'b1', color: '#c9a30a', cells: [[0,2],[0,3]] },
      { id: 'b2', color: '#7a3fc9', cells: [[1,1],[1,2]] },
      { id: 'b3', color: '#2fa35a', cells: [[2,2],[2,3],[2,4]] },
      { id: 'b4', color: '#d9822b', cells: [[3,0],[3,1]] },
      { id: 'b5', color: '#2b7fd9', cells: [[4,2],[4,3]] },
    ],
    rocks: [[3,3],[0,0]],
  },
  // Level 9 -- 5x5, five blocks + two rocks
  {
    rows: 5, cols: 5,
    ball: { r: 4, c: 4 }, hole: { r: 0, c: 0 },
    blocks: [
      { id: 'b1', color: '#c9a30a', cells: [[3,3],[3,4]] },
      { id: 'b2', color: '#7a3fc9', cells: [[2,2],[2,3]] },
      { id: 'b3', color: '#2fa35a', cells: [[1,1],[2,1]] },
      { id: 'b4', color: '#d9822b', cells: [[0,2],[0,3]] },
      { id: 'b5', color: '#2b7fd9', cells: [[3,0],[3,1]] },
    ],
    rocks: [[1,3],[4,1],[0,4]],
  },
  // Level 10 -- 5x5, five blocks + three rocks, hardest
  {
    rows: 5, cols: 5,
    ball: { r: 2, c: 2 }, hole: { r: 0, c: 0 },
    blocks: [
      { id: 'b1', color: '#c9a30a', cells: [[2,0],[2,1]] },
      { id: 'b2', color: '#7a3fc9', cells: [[0,2],[1,2]] },
      { id: 'b3', color: '#2fa35a', cells: [[3,2],[3,3]] },
      { id: 'b4', color: '#d9822b', cells: [[1,3],[1,4]] },
      { id: 'b5', color: '#2b7fd9', cells: [[3,0],[4,0]] },
    ],
    rocks: [[1,1],[3,1],[2,4],[4,2]],
  },
];

module.exports = LEVELS;