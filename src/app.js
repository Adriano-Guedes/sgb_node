const express = require('express');
const path = require('path');
const app = express();
const mysql = require('mysql2');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/main.html'));
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});

//db connection
var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root"
});


app.get('/create_db', (req, res) => {
  let dbName = req.query.db_name;
  con.query('CREATE DATABASE ' + dbName + ';', function (err, result) {
    if (err) throw err;
  });
  res.redirect("/create_table_path");
});

app.get('/create_table_path', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/createTable.html'));
});

app.post('/create_table', (req, res) => {
  let obj = req.body;
  console.log(obj);
  let dbName = obj.db_selector;
  let tableName = obj.table_name;

  if (!tableName) {
    return res.status(400).json({ error: "O nome da tabela é obrigatório!" });
  }

  let columns = [];
  let primaryKeys = [];

  Object.keys(obj).forEach(key => {
    let match = key.match(/^column_(\d+)_name$/);
    if (match) {
      let index = match[1];
      let columnName = obj[`column_${index}_name`];
      let columnType = obj[`column_${index}_type`];
      let columnSize = obj[`column_${index}_size`] || null;
      let isPrimaryKey = obj[`column_${index}_is_primary`] == "1";

      let columnDef = `${columnName} ${columnType}`;
      if (columnType === "VARCHAR" && columnSize) {
        columnDef += `(${columnSize})`;
      }

      columns.push(columnDef);

      if (isPrimaryKey) {
        primaryKeys.push(columnName);
      }
    }
  });

  if (columns.length === 0) {
    return res.status(400).json({ error: "É necessário definir pelo menos uma coluna!" });
  }

  if (primaryKeys.length > 0) {
    columns.push(`PRIMARY KEY (${primaryKeys.join(", ")})`);
  }

  let query = `CREATE TABLE ${dbName}.${tableName} (${columns.join(", ")});`;

  console.log("Query SQL:", query);

  con.query(query, function (err, result) {
    if (err) {
      console.error("Erro ao criar tabela:", err);
      return res.status(500).json({ error: "Erro ao criar tabela" });
    }
    res.redirect("/insert_in_table");
  });
});


app.get('/insert_in_table', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/insert.html'));
});

app.post('/insert_data', (req, res) => {
  let obj = req.body;
  let dbName = obj.db_selector;
  let tableName = obj.table_selector;
  let columns = [];
  let dados = [];
  const sql = `SHOW COLUMNS FROM ${tableName} IN ${dbName}`;
  let countFields = 1;

  // Fazendo a consulta para obter as colunas da tabela
  con.query(sql, (err, result) => {
    if (err) {
      console.error("Erro ao buscar colunas:", err);
      return res.status(500).json({ error: "Erro ao buscar colunas da tabela" });
    }

    // Preenchendo as colunas e dados
    result.forEach(x => {
      columns.push(x.Field);
      let valorInput = obj[`input${countFields}`];

      // Converte o valor se o tipo da coluna for int
      if (x.Type.startsWith("int") && !isNaN(valorInput)) {
        valorInput = parseInt(valorInput);
      }

      dados.push(valorInput);
      countFields += 1;
    });

    // Construindo a query SQL de forma otimizada
    const sqlColumns = `(${columns.join(', ')})`;
    const sqlValues = `(${dados.map(dado => (typeof dado === 'string' ? `'${dado}'` : dado)).join(', ')})`;

    const sqlInsert = `INSERT INTO ${dbName}.${tableName} ${sqlColumns} VALUES ${sqlValues}`;

    // Logando o SQL gerado
    console.log(sqlInsert);

    // Executando a consulta
    con.query(sqlInsert, (err, result) => {
      if (err) {
        console.error("Erro ao inserir dados:", err);
        return res.status(500).json({ error: "Erro ao inserir dados" });
      }
      res.redirect("/list_data_table");
    });
  });
});

app.get('/list_data_table', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/listTableData.html'));
});



app.get('/listar_db', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/listaDB.html'));
});





//api

app.get('/api/list_db', (req, res) => {
  con.query("SHOW DATABASES", function (err, result) {
    if (err) {
      console.error("Erro ao listar bancos:", err);
      return res.status(500).json({ error: "Erro ao listar bancos de dados" });
    }

    const bancosRemover = ["information_schema", "mysql", "performance_schema", "sys"];

    const databases = result.filter(db => !bancosRemover.includes(db.Database));

    res.json(databases);
  });
});

app.get('/api/list_tables', (req, res) => {
  let dbName = req.query.db;
  con.query(`SHOW TABLES FROM ${dbName};`, function (err, result) {
    if (err) {
      console.error("Erro ao listar tabelas:", err);
      return res.status(500).json({ error: "Erro ao listar tabelas" });
    }
    res.json(result);
  });
});

app.get('/api/list_columns', (req, res) => {
  const dbName = req.query.db;
  const tableName = req.query.table;

  if (!tableName) {
    return res.status(400).json({ error: "Nome da tabela não fornecido!" });
  }

  let sql = `SHOW COLUMNS FROM ${tableName} IN ${dbName}`;

  con.query(sql, (err, result) => {
    if (err) {
      console.error("Erro ao buscar colunas:", err);
      return res.status(500).json({ error: "Erro ao buscar colunas da tabela" });
    }
    res.json(result);
  });
});

app.get('/api/list_data', (req, res) => {
  const dbName = req.query.db;
  const tableName = req.query.table;

  const consultarColunaSql = `SHOW COLUMNS FROM ${tableName} IN ${dbName}`;
  
  con.query(consultarColunaSql, (err, columnsResult) => {
    if (err) {
      console.error("Erro ao buscar colunas:", err);
      return res.status(500).json({ error: "Erro ao buscar colunas da tabela" });
    }

    const consultaDataSql = `SELECT * FROM ${dbName}.${tableName}`;
    
    con.query(consultaDataSql, (err, dataResult) => {
      if (err) {
        console.error("Erro ao consultar dados:", err);
        return res.status(500).json({ error: "Erro ao realizar consulta" });
      }

      const retorno = {
        columns: columnsResult,
        data: dataResult
      };

      return res.json(retorno);
    });
  });
});


