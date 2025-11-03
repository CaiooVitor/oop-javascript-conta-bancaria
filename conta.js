// Classe base Conta
class Conta {
    #saldo;
    constructor(agencia, conta, saldo) {
        this.agencia = agencia;
        this.conta = conta;
        this.#saldo = saldo;
    }

    get saldo() {
        return this.#saldo;
    }

    _alterarValor(novoSaldo) {
        this.#saldo = novoSaldo;
    }

    depositar(valor) {
        this._alterarValor(this.#saldo + valor);
        this.verSaldo();
    }

    sacar(valor) {
        if (valor > this.#saldo) {
            console.log('Erro: saldo não pode ser negativo');
            return;
        }
        this._alterarValor(this.#saldo - valor);
        this.verSaldo();
    }

    verSaldo() {
        console.log(`Ag: ${this.agencia} | Conta: ${this.conta} | Saldo: R$${this.#saldo.toFixed(2)}`);
    }

    static compararSaldos(conta1, conta2) {
        if (conta1.saldo > conta2.saldo) {
            console.log('Conta 1 tem mais saldo!');
            return;
        }
        if (conta2.saldo > conta1.saldo) {
            console.log('Conta 2 tem mais saldo!');
            return;
        }
        console.log('As duas contas têm o mesmo saldo!');
    }
}

// Conta Corrente
class CC extends Conta {
    constructor(agencia, conta, saldo, limite) {
        super(agencia, conta, saldo);
        this.limite = limite;
    }

    sacar(valor) {
        if (valor > this.saldo + this.limite) {
            console.log('Saldo insuficiente!');
            this.verSaldo();
            return;
        }
        this._alterarValor(this.saldo - valor);
        this.verSaldo();
    }
}

// Conta Poupança
class CP extends Conta {
    constructor(agencia, conta, saldo) {
        super(agencia, conta, saldo);
    }

    rendimento(taxa = 10) { // taxa padrão 10%
        const novoSaldo = this.saldo + (this.saldo * (taxa / 100));
        this._alterarValor(novoSaldo);
        this.verSaldo();
    }
}

// Exportando classes para test.js
module.exports = { Conta, CC, CP };
