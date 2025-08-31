function fib (x) {

	if (x == 0 || x == 1) {return 1;}
	else {return fib(x-2) + fib(x-1);}

}

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("", (answer) => {
  let x = parseInt(answer);
  console.log(fib(x));
  rl.close();
});
