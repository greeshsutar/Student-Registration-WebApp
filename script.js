
/* ===== REFERÊNCIAS DOS ELEMENTOS ===== */
const submit = document.getElementById("btn");
const submiteddata = document.getElementById("studentForm");
const mainvalue = document.getElementById("mainvalue");
const studentid = document.getElementById("studentid");
const studentname = document.getElementById("studentname");
const gmail = document.getElementById("email");
const contact = document.getElementById("contact");

let editIndex = null;

/* ===== VALIDAÇÃO DOS CAMPOS ===== */

// Permite apenas letras, espaços e acentos no nome
studentname.addEventListener("input", function () {
    this.value = this.value.replace(/[^a-zA-ZÀ-ÿ\s'-]/g, "");
});

// Permite apenas números no telefone
contact.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "").slice(0, 10);
});

/* ===== CARREGAR DADOS SALVOS ===== */
let actualdata = JSON.parse(localStorage.getItem("task")) || [];

/* ===== EXIBIR ALUNOS CADASTRADOS ===== */
function renderData() {
    mainvalue.innerHTML = "";

    actualdata.forEach((obj, index) => {
        const div = document.createElement("div");
        div.className = "record-card";

        // Exibir informações do aluno
        const fields = [
            ["Nome", obj.name],
            ["Matrícula", obj.id],
            ["E-mail", obj.gmail],
            ["Telefone", obj.contact]
        ];

        fields.forEach(([label, value]) => {
            const p = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = label + ": ";
            p.appendChild(strong);
            p.appendChild(document.createTextNode(value));

            div.appendChild(p);
        });

        // Botão de edição
        const editbtn = document.createElement("button");
        editbtn.textContent = "Editar";
        editbtn.className = "editbtns";

        editbtn.addEventListener("click", function () {
            studentname.value = obj.name;
            studentid.value = obj.id;
            gmail.value = obj.gmail;
            contact.value = obj.contact;

            submit.textContent = "Atualizar aluno";
            editIndex = index;
        });

        // Botão de exclusão
        const delBtn = document.createElement("button");
        delBtn.textContent = "Excluir";
        delBtn.className = "editbtns";

        delBtn.addEventListener("click", function () {
            actualdata.splice(index, 1);

            localStorage.setItem("task", JSON.stringify(actualdata));

            if (editIndex === index) {
                editIndex = null;
                submit.textContent = "Cadastrar aluno";
                submiteddata.reset();
            }

            renderData();
        });

        div.appendChild(editbtn);
        div.appendChild(delBtn);

        mainvalue.appendChild(div);
    });
}

renderData();

/* ===== CADASTRAR E ATUALIZAR ALUNOS ===== */
submiteddata.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = studentname.value.trim();
    const matricula = studentid.value.trim();
    const email = gmail.value.trim();
    const telefone = contact.value.trim();

    // Verificar se todos os campos são válidos
    if (!submiteddata.checkValidity()) {
        submiteddata.reportValidity();
        return;
    }

    // Verificar quantidade de números do telefone
    if (!/^[0-9]{10}$/.test(telefone)) {
        alert("O telefone deve conter exatamente 10 números!");
        contact.focus();
        return;
    }

    // Impedir matrículas repetidas
    const exists = actualdata.some((item, index) => {
        return item.id === matricula && index !== editIndex;
    });

    if (exists) {
        alert("Esta matrícula já está cadastrada!");
        studentid.focus();
        return;
    }

    // Criar objeto com os dados do aluno
    const obj = {
        name: nome,
        id: matricula,
        gmail: email,
        contact: telefone
    };

    // Atualizar ou cadastrar aluno
    if (editIndex !== null) {
        actualdata[editIndex] = obj;
        editIndex = null;

        alert("Cadastro do aluno atualizado com sucesso!");
    } else {
        actualdata.push(obj);

        alert("Aluno cadastrado com sucesso!");
    }

    // Salvar informações no navegador
    localStorage.setItem("task", JSON.stringify(actualdata));

    renderData();
    submiteddata.reset();
    submit.textContent = "Cadastrar aluno";
});
