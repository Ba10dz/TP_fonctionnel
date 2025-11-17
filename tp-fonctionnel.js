var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var counter = 0;
function add(a, b) {
    return a + b;
}
function increment() {
    counter++;
    return counter;
}
//add est previsible car selon la valeur de a et b que l'on decide, on peut deviner la reponse et elle est fixe.
//increment est imprevisible car change de valeur à chaque execution donc pas fixe.
var student = { name: "Leo", grade: 14 };
// Partie 2
function updateGrade(student, newGrade) {
    return __assign(__assign({}, student), { grade: newGrade });
}
console.log(updateGrade(student, 873838338));
