function checkSpam(str) {
  if (!str) return false;
  let lowerStr = str.toLowerCase();
  return lowerStr.includes('росі') || lowerStr.includes('xxx');
}