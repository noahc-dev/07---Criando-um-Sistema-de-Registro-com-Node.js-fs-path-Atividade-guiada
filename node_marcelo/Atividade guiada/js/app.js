// 01.
// const path = require('path');
// console.log(__dirname);

// 02.
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'atendimentos.txt');
// console.log(caminhoArquivo);

// 03.
// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'atendimentos.txt');
// fs.writeFileSync(caminhoArquivo, 'Cliente: Ana | Serviço: Troca de teclado');
// console.log('Arquivo criado.');

// 04.
// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'atendimentos.txt');
// const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
// console.log(conteudo);

// 05.
// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'atendimentos.txt');
// fs.writeFileSync(caminhoArquivo, 'Cliente: Bruno | Serviço: Impressora');
// console.log('Novo registro salvo.');

// 06.
// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'atendimentos.txt');
// fs.appendFileSync(caminhoArquivo, '\nCliente: Carlos | Serviço: Formatação');
// console.log('Registro adicionado.');

// 07.
// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'registros', 'atendimentos.txt');
// fs.writeFileSync(caminhoArquivo, 'Cliente: Daniela | Serviço: Atualização');
// console.log('Arquivo salvo na pasta registros.');

// 08.
// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'registros', 'atendimentos.txt');
// const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
// console.log('Histórico:');
// console.log(conteudo);


// Desafio:
// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'atendimentos.txt');
// fs.appendFileSync(caminhoArquivo, '\nCliente: Felipe | Serviço: Driver');
// console.log('Registro adicionado.');

// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'atendimentos.txt');
// fs.appendFileSync(caminhoArquivo, '\nCliente: Gabriela | Serviço: Backup');
// console.log('Registro adicionado.');

// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'atendimentos.txt');
// fs.appendFileSync(caminhoArquivo, '\nCliente: Hugo | Serviço: Rede');
// console.log('Registro adicionado.');

// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'registros', 'registros.txt');
// fs.writeFileSync(caminhoArquivo, 'Cliente: Hugo | Serviço: Rede');
// console.log('Arquivo salvo na pasta registros.');

// const fs = require('fs');
// const path = require('path');
// const caminhoArquivo = path.join(__dirname, 'registros', 'registros.txt');
// const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
// console.log('Histórico:');
// console.log(conteudo);