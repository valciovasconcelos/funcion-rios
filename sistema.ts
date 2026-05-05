// Classe Funcionario
class Funcionario {
    public matricula: number;
    public nome: string;
    public cargo: string;
    public salario: number;

    // Construtor que inicializa todas as propriedades
    constructor(matricula: number, nome: string, cargo: string, salario: number) {
        this.matricula = matricula;
        this.nome = nome;
        this.cargo = cargo;
        this.salario = salario;
    }
}

// Classe Empresa
class Empresa {
    // Propriedade privada: lista de funcionários da empresa
    private funcionarios: Funcionario[];

    constructor() {
        this.funcionarios = [];
    }

    // Adiciona um novo funcionário à empresa
    public adicionarFuncionario(funcionario: Funcionario): void {
        this.funcionarios.push(funcionario);
        console.log(`Funcionário ${funcionario.nome} adicionado com sucesso.`);
    }

    // Atualiza o salário do funcionário com a matrícula especificada
    public atualizarSalario(matricula: number, salario: number): void {
        const funcionario = this.consultarFuncionario(matricula);
        
        // Trata o caso onde o funcionário é encontrado ou não
        if (funcionario) {
            funcionario.salario = salario;
            console.log(`Salário do funcionário ${funcionario.nome} atualizado para R$ ${salario.toFixed(2)}.`);
        } else {
            console.error(`Erro: Funcionário com matrícula ${matricula} não encontrado para atualizar o salário.`);
        }
    }

    // Retorna o funcionário com a matrícula especificada, ou undefined se não encontrado
    public consultarFuncionario(matricula: number): Funcionario | undefined {
        return this.funcionarios.find(f => f.matricula === matricula);
    }
}

// --- Funções para testar o sistema ---

// Função para cadastrar funcionários
function testarCadastro(empresa: Empresa): void {
    console.log("--- Cadastro de Funcionários ---");
    // Criando três instâncias de Funcionario
    const func1 = new Funcionario(101, "Alice Silva", "Desenvolvedora Frontend", 4500);
    const func2 = new Funcionario(102, "Bruno Santos", "Desenvolvedor Backend", 5000);
    const func3 = new Funcionario(103, "Carlos Oliveira", "Gerente de Projetos", 8000);

    // Adicionando as instâncias à empresa
    empresa.adicionarFuncionario(func1);
    empresa.adicionarFuncionario(func2);
    empresa.adicionarFuncionario(func3);
}

// Função para atualizar salário
function testarAtualizacaoSalario(empresa: Empresa): void {
    console.log("\n--- Atualização de Salário ---");
    // Atualiza o salário de um dos funcionários existentes (matrícula 102)
    empresa.atualizarSalario(102, 5500);

    // Teste de erro: tentar atualizar o salário de um funcionário que não existe
    empresa.atualizarSalario(999, 1000);
}

// Função para consultar funcionário
function testarConsulta(empresa: Empresa): void {
    console.log("\n--- Consulta de Funcionário ---");
    
    // Consulta um funcionário existente e imprime as informações
    const matriculaParaConsultar = 101;
    const funcionario = empresa.consultarFuncionario(matriculaParaConsultar);

    if (funcionario) {
        console.log(`Funcionário encontrado:
    Matrícula: ${funcionario.matricula}
    Nome: ${funcionario.nome}
    Cargo: ${funcionario.cargo}
    Salário: R$ ${funcionario.salario.toFixed(2)}`);
    } else {
        console.log(`Funcionário com matrícula ${matriculaParaConsultar} não encontrado.`);
    }

    // Teste de erro: consultar funcionário inexistente
    const funcInexistente = empresa.consultarFuncionario(999);
    if (!funcInexistente) {
        console.log("Teste de consulta de funcionário inexistente (999): Retornou undefined, conforme esperado.");
    }
}

// --- Execução Principal ---
function main() {
    const minhaEmpresa = new Empresa();

    testarCadastro(minhaEmpresa);
    testarAtualizacaoSalario(minhaEmpresa);
    testarConsulta(minhaEmpresa);
}

// Inicia os testes
main();
