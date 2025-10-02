const fs = require("fs")
const path = require("path")

const collections = ["usuarios", "autobiografias", "capitulos", "respostas_entrevista"]

const db = {}

collections.forEach(name => {
  const filePath = path.join(__dirname, "..", "data", `${name}.json`)

  if(!fs.existsSync(filePath)) {
    console.error(`Arquivo nao encontrado ${filePath}`)
    process.exit(1)
  }

  const content = fs.readFileSync(filePath, "utf-8")
  db[name] = JSON.parse(content)
})

fs.writeFileSync(
  path.join(__dirname, "..", "db.json"),
  JSON.stringify(db, null, 2),
  "utf-8"
)

console.log("db.json Gerado com sucesso")