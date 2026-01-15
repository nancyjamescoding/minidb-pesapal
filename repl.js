const readline = require("readline")
const { execute } = require("./engine")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

console.log("MiniDB Ready")

rl.on("line", line => {
  try {
    const result = execute(line)
    if (result !== undefined) console.table(result)
  } catch (e) {
    console.error("Error:", e.message)
  }
})
