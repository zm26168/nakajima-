
function bmi() {
    var h = document.getElementById('height').value;
    var w = document.getElementById('weight').value;

    h = h / 100;

    var result = w / (h * h);

    alert(result.toFixed(2));
}
