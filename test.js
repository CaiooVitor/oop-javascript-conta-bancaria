const { Conta, CC, CP } = require('./conta.js');

// Teste Conta Corrente
const cc = new CC(11, 22, 100, 200);
cc.depositar(300);
cc.sacar(250);
cc.sacar(100); // teste limite

// Teste Conta Poupança
const cp = new CP(12, 34, 1000);
cp.rendimento(10);
cp.depositar(500);
cp.sacar(200);

// Comparação de saldos
Conta.compararSaldos(cc, cp);
