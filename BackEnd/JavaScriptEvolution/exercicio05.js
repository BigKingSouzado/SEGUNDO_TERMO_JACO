nome = "Jaco";
media = 65;

console.log("----- Aprovado ou reprovado? -----\n")

if (media > 70 && media < 100) {
    console.log(`Media: ${media} -> Aprovado`);
} else if (media > 50 && media < 70) {
    console.log(`Media: ${media} -> Recuçeracao`);
} else if (media > 0 && media < 50) {
    console.log(`Media: ${media} -> Reprovado`);
} else {
    console.log("Nota invalida");
}

