const formatVipName = (nome, isVip) => isVip === true ? nome + "⭐" : nome;

const nome = "Giacomo";

console.log(formatVipName(nome, true));