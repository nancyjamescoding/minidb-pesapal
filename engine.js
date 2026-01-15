const db = {
    tables: {}
}
function normalizeQuotes(sql) {
    return sql
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
}
function tokenize(sql) {
    sql = normalizeQuotes(sql)
    return sql
      .replace(/\(/g, " ( ")
      .replace(/\)/g, " ) ")
      .replace(/,/g, " , ")
      .replace(/;/g, "")
      .trim()
      .split(/\s+/)
}
function parseCreateTable(tokens) {
    const table = tokens[2]
    const cols = []
    let i = 4
  
    while (tokens[i] !== ")") {
      const name = tokens[i++]
      const type = tokens[i++]
      const flags = []
      while (tokens[i] !== "," && tokens[i] !== ")") {
        flags.push(tokens[i++])
      }
      if (tokens[i] === ",") i++
  
      cols.push({ name, type, flags })
    }
    return { table, cols }
}
  
function createTable({ table, cols }) {
    if (db.tables[table]) throw new Error("Table already exists")
  
    const schema = {}
    const primaryKeys = []
    const uniqueKeys = []
  
    cols.forEach(c => {
      schema[c.name] = c.type
      if (c.flags.includes("PRIMARY")) primaryKeys.push(c.name)
      if (c.flags.includes("UNIQUE")) uniqueKeys.push(c.name)
    })
  
    db.tables[table] = {
        schema,
        rows: [],
        primaryKeys,
        uniqueKeys,
        indexes: {}
      }      
  
    return { message: "Table created" }
  }
  function parseInsert(tokens) {
    const table = tokens[2]
    const values = []
    let i = tokens.indexOf("(") + 1
  
    while (tokens[i] !== ")") {
      values.push(tokens[i].replace(/"/g, ""))
      i++
    }
  
    return { table, values }
  }
  
function insertRow({ table, values }) {
    const t = db.tables[table]
    if (!t) throw new Error("Table not found")
  
    const row = {}
    const cols = Object.keys(t.schema)
  
    cols.forEach((c, i) => row[c] = values[i])
  
    t.primaryKeys.forEach(pk => {
      if (t.rows.some(r => r[pk] === row[pk]))
        throw new Error("Duplicate primary key")
    })
  
    t.uniqueKeys.forEach(uk => {
      if (t.rows.some(r => r[uk] === row[uk]))
        throw new Error("Duplicate unique key")
    })
  
    t.rows.push(row)
    return { message: "Row inserted" }
}
function parseSelect(tokens) {
    const table = tokens[tokens.indexOf("FROM") + 1]
    return { table }
  }
  
function selectAll(table) {
    const t = db.tables[table]
    if (!t) throw new Error("Table not found")
    return t.rows
}

  
function runSQL(sql) {
    const upper = tokenize(sql.toUpperCase())
    const raw = tokenize(sql)
  
    if (upper[0] === "CREATE" && upper[1] === "TABLE") {
      return createTable(parseCreateTable(raw))
    }
  
    if (upper[0] === "INSERT") {
      return insertRow(parseInsert(raw))
    }
  
    if (upper[0] === "SELECT") {
      return selectAll(parseSelect(raw).table)
    }
  
    throw new Error("Unknown SQL command")
  }
  
  function execute(sql) {
    sql = sql.trim()
    if (!sql) return { ok: true }
  
    return runSQL(sql)
}
  
module.exports = { execute }
  