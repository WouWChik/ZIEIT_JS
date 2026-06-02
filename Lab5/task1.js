let styles = ["Jazz", "Blues"];
styles.push("Rock-n-Roll");

let centerIndex = Math.floor((styles.length - 1) / 2);
styles[centerIndex] = "Classics";

alert(styles.shift());
styles.unshift("Rap", "Reggae");