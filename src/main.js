document.body.innerText = "Olá Mundo!";

//Objetos em javascript
const usuario = {
  nome: "Fernando",
  idade: 23,
  endereco: {
    rua: "Rua Paraná",
    numero: 737,
  },

};

document.body.innerText = "cidade" in usuario;
document.body.innerText = "nome" in usuario;

document.body.innerText = Object.keys(usuario);
document.body.innerText = JSON.stringify(Object.values(usuario));
document.body.innerText = JSON.stringify(Object.values(usuario));


//desestruturação
//const endereco = usuario.endereco;
//const { endereco } = usuario;
//document.body.innerText = JSON.stringify(endereco);

//const { idade, nome } = usuario;
//document.body.innerText = JSON.stringify((idade, nome ));

//const { endereco:adress, idade:age  } = usuario;
//document.body.innerText = JSON.stringify((adress, age));

//const { nome:name, sobrenome = "Maia" } = usuario;
//document.body.innerText = JSON.stringify((name, sobrenome));

//const array =[1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
//const primeiro = array[0];
//document.body.innerText = primeiro;

//const [first, second, , quarto, quinto] = array;
//document.body.innerText = JSON.stringify({ first, second, quarto, quinto});

//Rest operator
//const { nome, idade, ...rest } = usuario;
//document.body.innerText = JSON.stringify(rest);

//const { numUm, numDois, ...restDoArray } = array;
//document.body.innerText = restDoArray;

//ES Modules




