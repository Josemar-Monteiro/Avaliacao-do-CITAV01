class ContaBancaria {
    constructor(titular, numeroConta, saldoInicial = 0) {
        this.titular = titular;
        this.numeroConta = numeroConta;
        this.saldo = saldoInicial;
    }

    depositar(valor) {
        if (valor <= 0) {
            console.log("❌ Valor de depósito inválido!");
            return false;
        }
        
        this.saldo += valor;
        console.log(`✅ Depósito de kzs ${valor} realizado com sucesso!`);
        return true;
    }

    levantar(valor) {
        if (valor <= 0) {
            console.log("❌ Valor de levantamento inválido!");
            return false;
        }
        
        if (valor > this.saldo) {
            console.log(`❌ ${this.titular}: O Saldo da sua conta e insuficiente!`);
            return false;
        }
        
        this.saldo -= valor;
        console.log(`✅ Levantamento de kzs ${valor} realizado com sucesso!`);
        return true;
    }

    // Ver saldo
    verSaldo() {
        console.log(`💰 Saldo atual de ${this.titular}: kzs ${this.saldo.toFixed(2)}`);
        return this.saldo;
    }
}

console.log("🏦 JMBANCO - Sistema Bancário\n");

const conta1 = new ContaBancaria("João Monteiro", "12345-6", 1000);
const conta2 = new ContaBancaria("Manuel Junior", "78901-2", 500);

console.log("--- OPERAÇÕES INICIAIS ---");
conta1.verSaldo();
conta2.verSaldo();

console.log("\n--- DEPÓSITOS ---");
conta1.depositar(500);
conta1.verSaldo();
conta2.levantar(800)