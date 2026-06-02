function countElements(arr) {
  let map = new Map();

  for (let item of arr) {
    map.set(item, (map.get(item) || 0) + 1);
  }

  return map;
}