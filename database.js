const sqlite3 = require('sqlite3')

const {open} = require('sqlite')

const criarBanco = async () => {

    const db = await open ({

filename: './database.db',
driver: sqlite3.Database

    })

await db.exec(`
    CREATE TABLE IF NOT EXISTS produtos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    categoria TEXTO,
    quantidade INTEGER,
    preco REAL 
    )
    `
)

await db.exec(`

    INSERT INTO produtos(nome, categoria, quantidade, preco) VALUES
    ('Smartphone Samsung G24', 'Eletrônicos', 54, 2500),
    ('Notebook Dell Inspiron', 'Informática', 10, 4200),
    ('Cadeira Gamer RGB','Móveis', 15, 1200)
    
    `)

console.log("Tabela de estoque pronta para receber mercadorias")


const inventario = await db.all(`SELECT * FROM produtos`)
console.log ('INVENTÁRIO COMPLETO')
console.table(inventario)


 // Buscando item específico
    //                                   Busque o preco na tabela produtos do item de id 2
    const produtoEspecifico = await db.all(`SELECT preco FROM produtos WHERE id = 2`)
    console.log("O preço do produto de id 2 é:")
    console.log(produtoEspecifico)

    // UPDATE 
    await db.run(`
        UPDATE produtos -- ATUALIZE produtos
        SET preco = 4500, -- DEFINA preço que agora é 4500
            quantidade = 50
        WHERE id = 2  -- No id 2
        `)
    
    console.log("Preço do Notebook atualizado!")

    await db.run(`
        UPDATE produtos
        SET categoria = 'Eletrônicos Premium'
        WHERE id = 1
        `)

    // Removendo Dados
    await db.run(`
        DELETE FROM produtos
        WHERE id = 3
        `)

}



criarBanco()