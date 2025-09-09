const prompt = require("prompt-sync")();

function start() {
  console.clear();
  console.log(
    "Você antes de morrer, fez uma cirurgia de transferência de corpo, onde médicos transferem sua mente para dentro de um jogo!",
  );
  console.log("Seja bem-vindo ao SwordRPG!!!!!!!!");
  let classe = Number(
    prompt(`Escolha uma classe:
  ---------------------------------------------------
  [1] Guerreiro
  ---------------------------------------------------
  [2] Mago
  ---------------------------------------------------
  [3] Assassino
  ---------------------------------------------------
  Escolha um número: `),
  );
  if (classe === 1) {
    console.clear();
    console.log("Você escolheu Guerreiro!");
    console.log(`
Status:
HP: 100/100
MP: 0/100
Força: 90/100
Agilidade: 50/100
Inteligência: 0/100
-------------------------------------
`);
  } else if (classe === 2) {
    console.clear();
    console.log("Você escolheu Mago!");
    console.log(`
Status:
HP: 30/100
MP: 100/100
Força: 5/100
Agilidade: 65/100
Inteligência: 100/100
-------------------------------------
`);
  } else if (classe === 3) {
    console.clear();
    console.log("Você escolheu Assassino!");
    console.log(`
Status:
HP: 55/100
MP: 45/100
Força: 65/100
Agilidade: 100/100
Inteligência: 35/100
-------------------------------------
`);
  } else {
    console.log("Opção inválida!");
    return start(); // Reinicia a função se a opção for inválida
  }
}

function portal1() {
  let pt1 = Number(
    prompt(`Você encontra um portal de um dungeon, você escolhe entrar ou não?:
[1] Sim
[2] Não
: `),
  );
  if (pt1 === 1) {
    console.log("Ótima escolha, se prepare para derrotar os monstros!");
  } else if (pt1 === 2) {
    console.log("Seu preguiçoso!");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("...");
    console.log("Você morreu de sedentarismo extremo!");
    console.log("FIM DE JOGO!");
    return; // Para a execução se o jogador não entrar
  } else {
    console.log("Opção inválida!");
    return start(); // Reinicia a função se a opção for inválida
  }
  console.clear();
}

//Portal 1 do Guerreiro
function gpt1() {

  //primeira luta
  console.log("Ao entrar na Dungeon você se depara com um goblin!");
  let lutaG = Number(prompt(`O que você faz:
  [1] Ir para combate
  [2] Sair correndo
  : `));

  console.clear();

  if (lutaG === 1) {
    console.log("O goblin corre em sua direção!");
    let lutaG1 = Number(prompt(`O que você faz:
    [1] Atacar
    [2] Defender
    : `));

    console.clear();
    
    if (lutaG1 === 1 || lutaG1 === 2) {
      console.log("Você consegue derrotar o goblin facilmente!");
    } else {
      console.log("Opção inválida! O goblin te ataca e você perde HP!");
    }
  } else if (lutaG === 2) {
    console.log("Você tenta fugir, mas o goblin é mais rápido!");
    console.log("Você é forçado a lutar!");
  } else {
    console.log("Opção inválida! O goblin aproveita sua hesitação para atacar!");
  }

  //segunda luta
  console.log("De repente você se depara com o boss da dungeon: Serbelos!!!");
  let lutaG2 = Number(
    prompt(`No mesmo momento Serbelos avança rapidamente em você. O que você faz:
  [1] Esquiva
  [2] Defende
  : `),
  );
  console.clear();

  if (lutaG2 === 1 || lutaG2 === 2) {
    console.log(
      "Sua ação funciona! O Serbelos se afasta um pouco, reconhecendo você como um inimigo forte.",
    );
    console.clear();

    let lutaG3 = Number(prompt(`O que você faz agora:
  [1] Ir para cima com tudo, sem piedade 
  [2] Ficar estudando o ataque do Serbelos até encontrar uma brecha
  : `));
    console.clear();

    if (lutaG3 === 1 || lutaG3 === 2) {
      console.log("Você consegue derrotar o Serbelos após uma batalha épica!");
      console.log("🎉 VITÓRIA! 🎉");
      console.log("Você termina a dungeon e ganha um amuleto da sorte!");
      console.log("Parabéns, guerreiro! Você completou sua primeira missão!");
    } else {
      console.log("Opção inválida! O Cérberos aproveita e te derrota!");
      console.log("GAME OVER!");
      console.clear();
    }
  } else {
    console.log("Opção inválida! O Cérberos te ataca diretamente!");
    console.log("GAME OVER!");
    console.clear();
  }
}


//Portal 2 guerreiro
function gpt2() {
  console.log("Uma semana depois você acha outra dungeon");
  let lutaG = Number(prompt(`O que você faz:
  [1] Entrar
  [2] Ir embora
  : `));
  console.log('Antes de você pensar você é sugado para dentro')
  console.clear();
  
  let lutaG2e1 = Number(prompt(`Dentro da dungeo tem um cavaleiro esqueleto!
  O que você faz:
  [1] Você vai devagar para pega-lo de surpresa
  [2] Você sai que nem um louco até o cavaleiro para ir um x1
  : `));
  console.clear();

  if (lutaG2e1 === 1 || lutaG2e1 === 2) {
    console.log("Você finaliza facilmente o cavaleiro");
  } else {
    console.log("Opção inválida!");
  }
  console.log('A frente esta a sala do boss e você sente uma presença maligna')
  let lutaG2e2 = Number(prompt(`Você entra e ve um cavaleiro sombrio, oque você faz:
  [1] Você tenta atcar 
  [2] Você espera
  : `));
  console.log();
  console.log()
  
  if(lutaG2e2 == 1 ) {
    console.log('Você não faz nenhum efeito nele!')
    console.log('Assim ele percebe sua presença')
    let oferta = prompt(`Ele fala uma oferta para você!
    [1] Aceitar a oferta e virar o cavaleiro sombrio no lugar dele
    [2] Você recusa e tenta atacar ele`)

    if(oferta == 1) {
      console.log('Ele deixa você o matar, e você se torna o novo cavaleiro das sombras')
    } else if(oferta == 2){
      console.log('Você morre facilmente na mão dele')
    }
  }else if(lutaG2e2 == 2){
    console.log('Ele percebe sua presença!')
    oferta
  }
  console.log('fim')
  console.log('estamos trabalhando para melhorar este jogo...')
  return start();
}

// Execução do jogo
start();
portal1();
gpt1();
gpt2()